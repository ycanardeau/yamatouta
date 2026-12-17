import axios, {
	type AxiosError,
	type AxiosInstance,
	type InternalAxiosRequestConfig,
} from 'axios';

// A small replacement for axios-retry, which is no longer maintained. Like its
// defaults, it retries network errors and 5xx responses of idempotent
// requests, waiting exponentially longer each time.
const idempotentMethods = ['get', 'head', 'options', 'put', 'delete'];

const shouldRetry = (error: AxiosError): boolean => {
	if (error.code === 'ECONNABORTED' || axios.isCancel(error)) return false;
	const method = error.config?.method?.toLowerCase() ?? '';
	if (!idempotentMethods.includes(method)) return false;
	return error.response === undefined || error.response.status >= 500;
};

const exponentialDelay = (retryCount: number): number => {
	const delay = 2 ** retryCount * 100;
	return delay + delay * 0.2 * Math.random();
};

type RetryConfig = InternalAxiosRequestConfig & { retryCount?: number };

export const axiosRetry = (
	instance: AxiosInstance,
	{ retries }: { retries: number },
): void => {
	instance.interceptors.response.use(undefined, async (error: AxiosError) => {
		const config = error.config as RetryConfig | undefined;
		if (!config || !shouldRetry(error)) throw error;

		const retryCount = config.retryCount ?? 0;
		if (retryCount >= retries) throw error;

		config.retryCount = retryCount + 1;
		await new Promise((resolve) =>
			setTimeout(resolve, exponentialDelay(config.retryCount!)),
		);
		return instance.request(config);
	});
};
