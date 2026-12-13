//React modules
import React from 'react';

//Desktop shell
import { appWindow } from '@/lib/bridge.js';

//Components
import Button from './button.jsx';

class Controls extends React.Component {
	constructor() {
		super();

		//Set default window state to maximize icon
		this.state = { maximize: true };

		this.window = appWindow();
		this.unlisten = null;
	}

	async componentDidMount() {
		//Disable drag and drop into window functionality
		document.body.addEventListener('dragover', this.onDragOver, false);
		document.body.addEventListener('drop', this.onDrop, false);

		//Keep the max/restore icon in sync with the window
		this.syncMaximized();
		const unlisten = await this.window.onResized(this.syncMaximized);
		if (this.unmounted) unlisten();
		else this.unlisten = unlisten;
	}

	componentWillUnmount() {
		this.unmounted = true;
		document.body.removeEventListener('dragover', this.onDragOver, false);
		document.body.removeEventListener('drop', this.onDrop, false);
		if (this.unlisten) this.unlisten();
	}

	syncMaximized = async () => {
		const maximized = await this.window.isMaximized();
		if (!this.unmounted) this.setState({ maximize: !maximized });
	};

	//Prevent drag and drop
	onDragOver = event => {
		event.dataTransfer.effectAllowed = 'move';
		event.preventDefault();
	};
	onDrop = event => event.preventDefault();

	//Define action for each control button
	minimize = () => this.window.minimize();
	maximize = () => this.window.maximize();
	restore = () => this.window.unmaximize();
	exit = () => this.window.close();

	render() {
		return (
			<div id='controls'>
				<Button type='minimize' action={this.minimize} />
				<Button
					type={this.state.maximize ? 'maximize' : 'restore'}
					action={this.state.maximize ? this.maximize : this.restore}
				/>
				<Button type='exit' action={this.exit} />
			</div>
		);
	}
}

export default Controls;
