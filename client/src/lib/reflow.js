// UI-side client for the Reflow file engine (the C# ReflowController).
// Each method returns a JSON string shaped { Response, Error }.
import { callBackend } from '@/lib/bridge.js';

const invoke = async (method, payload) => {
	const raw = await callBackend(method, payload === undefined ? null : payload);
	const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
	if (data && data.Error) throw new Error(data.Error);
	return data ? data.Response : undefined;
};

// Objects travel as JSON strings, which is what the C# controller expects.
const asJson = value => (typeof value === 'string' ? value : JSON.stringify(value));

export default class APIController {
	fetchFilesInDirectory = path => invoke('GetFilesInDirectory', path);
	fetchFilesCount = () => invoke('GetFilesCount');
	fetchFiles = () => invoke('GetFiles');
	setFileOrder = ids => invoke('SetFileOrder', asJson(ids));
	syncFiles = files => invoke('SyncFiles', asJson(files));
	fetchTags = () => invoke('GetTags');
	updateTagsStructure = tags => invoke('UpdateTagsStructure', asJson(tags));
	updateTagsData = tag => invoke('UpdateTagsData', asJson(tag));
	applyTagToFiles = tag => invoke('AddTag', asJson(tag));
	renameFiles = config => invoke('RenameFiles', asJson(config));
	getRenameProgress = () => invoke('GetProgress');
}
