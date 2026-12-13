// Keeps the backend's rule list and the file preview in step with the rules on screen.
// Reads the Redux store directly, so it always sends the rules as they are after the
// last dispatch (component props can still hold the previous render's values).
import store from '@/redux/store';
import APIController from '@/lib/reflow';
import * as alert_actions from '@/shared/notifications/alert/actions';
import * as files_actions from './containers/files/actions';

const reflow = new APIController();

export const optionsToObject = options => {
	const result = {};
	options.forEach(option => {
		result[option.props.name] = option.props.value;
	});
	return result;
};

const reloadFiles = async () => {
	const files = await reflow.fetchFiles();
	const count = await reflow.fetchFilesCount();
	store.dispatch(files_actions.load(files));
	store.dispatch(files_actions.setCount(count));
};

// Runs a backend change, then refreshes the preview. Shows one friendly alert on failure.
export const withPreview = async change => {
	store.dispatch(files_actions.updateLoader(true, 'Updating the preview...'));
	try {
		await change(reflow);
		await reloadFiles();
		return true;
	} catch (err) {
		console.error(err);
		store.dispatch(
			alert_actions.openAlert(
				'Reflow couldn\'t update the preview',
				'Please try again. If it keeps happening, restart Reflow.',
				[{ label: 'OK', action: false }],
				err
			)
		);
		return false;
	} finally {
		store.dispatch(files_actions.updateLoader(false, 'Loading...'));
	}
};

// Sends the whole rule list (after a reorder or a removal).
export const syncRules = () =>
	withPreview(api =>
		api.updateTagsStructure(
			store.getState().rename.attributes.data.map(rule => ({
				OrderId: rule.id,
				TagType: rule.tagType,
				Options: optionsToObject(rule.options),
			}))
		)
	);

// Tells the backend the order the list is sorted in, so numbering runs down the list.
export const syncFileOrder = () =>
	withPreview(api => api.setFileOrder(store.getState().rename.files.data.map(file => file.id)));
