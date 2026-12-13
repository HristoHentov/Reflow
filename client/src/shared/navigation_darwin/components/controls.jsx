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
		this.state = { fullscreen: true, disabled: false, icon: false };

		this.window = appWindow();
		this.unlisten = null;
	}

	async componentDidMount() {
		//Disable drag and drop into window functionality
		document.body.addEventListener('dragover', this.onDragOver, false);
		document.body.addEventListener('drop', this.onDrop, false);

		//Grey out the traffic lights when the window loses focus, like native macOS windows
		const unlisten = await this.window.onFocusChanged(({ payload: focused }) =>
			focused ? this.enableControls() : this.disabledControls()
		);
		if (this.unmounted) unlisten();
		else this.unlisten = unlisten;
	}

	componentWillUnmount() {
		this.unmounted = true;
		document.body.removeEventListener('dragover', this.onDragOver, false);
		document.body.removeEventListener('drop', this.onDrop, false);
		if (this.unlisten) this.unlisten();
	}

	//Disable and enable controls on focus and blur
	disabledControls = () => this.setState({ disabled: true });
	enableControls = () => this.setState({ disabled: false });

	//Prevent drag and drop
	onDragOver = event => {
		event.dataTransfer.effectAllowed = 'move';
		event.preventDefault();
	};
	onDrop = event => event.preventDefault();

	//Define action for each control button
	minimize = () => this.window.minimize();
	fullscreen = () => {
		this.window.setFullscreen(true);
		this.setState({ fullscreen: false });
	};
	restore = () => {
		this.window.setFullscreen(false);
		this.setState({ fullscreen: true });
	};
	exit = () => this.window.close();

	//Show and hide icon
	showIcon = () => this.setState({ icon: true });
	hideIcon = () => this.setState({ icon: false });

	render() {
		return (
			<div id='controls' onMouseEnter={this.showIcon} onMouseLeave={this.hideIcon}>
				<Button
					type='exit'
					action={this.exit}
					disabled={this.state.disabled}
					icon={this.state.disabled ? false : this.state.icon}
				/>
				<Button
					type='minimize'
					action={this.minimize}
					disabled={this.state.disabled || !this.state.fullscreen ? true : false}
					icon={this.state.disabled || !this.state.fullscreen ? false : this.state.icon}
				/>
				<Button
					type={this.state.fullscreen ? 'fullscreen' : 'restore'}
					action={this.state.fullscreen ? this.fullscreen : this.restore}
					disabled={this.state.disabled}
					icon={this.state.disabled ? false : this.state.icon}
				/>
			</div>
		);
	}
}

export default Controls;
