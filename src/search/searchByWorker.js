/** Replaces the file of the same name in @easyops-cn/docusaurus-search-local, to start our worker. */
import * as Comlink from "comlink";

let remoteWorkerPromise;

function getRemoteWorker() {
	if (!remoteWorkerPromise) {
		const Remote = Comlink.wrap(new Worker(new URL("./worker.js", import.meta.url)));
		remoteWorkerPromise = new Remote();
	}
	return remoteWorkerPromise;
}

export async function fetchIndexesByWorker(baseUrl, searchContext) {
	// The indexes only exist in a production build.
	if (process.env.NODE_ENV !== "production") return;
	await (await getRemoteWorker()).fetchIndexes(baseUrl, searchContext);
}

export async function searchByWorker(baseUrl, searchContext, input, limit) {
	if (process.env.NODE_ENV !== "production") return [];
	return (await getRemoteWorker()).search(baseUrl, searchContext, input, limit);
}
