import { AppModule } from '@/AppModule';
import config from '@/config';
import '@/i18n';
import { MikroORM, RequestContext } from '@mikro-orm/core';
import { EntityManager } from '@mikro-orm/mariadb';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ConnectSessionKnexStore } from 'connect-session-knex';
import cookieParser from 'cookie-parser';
import crypto from 'crypto';
import csurf from 'csurf';
import { NextFunction, Request, Response } from 'express';
import session from 'express-session';
import { readFile } from 'fs/promises';
import handlebars from 'handlebars';
import helmet from 'helmet';
import { IncomingMessage, ServerResponse } from 'http';
import passport from 'passport';
import { join } from 'path';

async function bootstrap(): Promise<void> {
	const app = await NestFactory.create<NestExpressApplication>(AppModule);

	app.use((req: Request, res: Response, next: NextFunction) => {
		// Code from: https://github.com/TheBrenny/nonce-express/blob/8794bb436046b858d7c8761871dc90c6cd541640/nonce.js#L16.
		res.locals['nonce'] = crypto.randomBytes(16).toString('base64');

		next();
	});

	app.use(
		helmet({
			contentSecurityPolicy: {
				useDefaults: true,
				directives: {
					scriptSrc: [
						"'self'",
						(req: IncomingMessage, res: ServerResponse): string =>
							`'nonce-${(res as Response).locals['nonce']}'`,
						...config.contentSecurityPolicy.scriptSrc,
					],
					imgSrc: [
						"'self'",
						'data:',
						...config.contentSecurityPolicy.imgSrc,
					],
					connectSrc: [
						"'self'",
						...config.contentSecurityPolicy.connectSrc,
					],
				},
			},
		}),
	);

	app.useStaticAssets(config.clientBuildPath, { index: false });
	app.setBaseViewsDir(join(__dirname, '..', 'views'));
	const templates = new Map<string, HandlebarsTemplateDelegate>();
	app.engine(
		'hbs',
		(
			path: string,
			options: object,
			callback: (e: unknown, rendered?: string) => void,
		): void => {
			(async (): Promise<string> => {
				let template = templates.get(path);
				if (!template) {
					template = handlebars.compile(await readFile(path, 'utf8'));
					templates.set(path, template);
				}
				return template(options);
			})().then((rendered) => callback(null, rendered), callback);
		},
	);
	app.setViewEngine('hbs');

	app.enableCors({
		origin: config.cors.allowedOrigins,
		credentials: true,
	});

	app.use(cookieParser());

	// See https://mikro-orm.io/docs/identity-map#-requestcontext-helper-for-di-containers.
	app.use((request: Request, response: Response, next: NextFunction) => {
		const orm = app.get<MikroORM>(MikroORM);

		RequestContext.create(orm.em, next);
	});

	// TODO: Replace with connect-redis.
	app.use(
		session({
			secret: config.session.secret,
			resave: false,
			saveUninitialized: false,
			store: new ConnectSessionKnexStore({
				knex: app.get(EntityManager).getKnex(),
			}),
		}),
	);

	app.use(passport.initialize());
	app.use(passport.session());

	if (process.env.NODE_ENV !== 'development') {
		app.use(
			csurf({
				cookie: {
					httpOnly: true,
					domain: config.cookie.domain,
				},
			}),
		);

		app.use((request: Request, response: Response, next: NextFunction) => {
			response.cookie('XSRF-TOKEN', request.csrfToken(), {
				domain: config.cookie.domain,
			});

			next();
		});
	}

	await app.listen(config.port);
}
bootstrap();
