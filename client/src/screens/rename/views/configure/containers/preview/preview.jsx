//React modules
import PropTypes from 'prop-types';
import React from 'react';

//Redux modules
import { connect } from 'react-redux';

//Desktop shell
import { previewUrl } from '@/lib/bridge.js';

const IMAGE = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'svg', 'avif', 'ico'];
const VIDEO = ['mp4', 'webm', 'mov', 'm4v'];
const AUDIO = ['mp3', 'wav', 'ogg', 'm4a', 'flac'];
const ICONS = {
	pdf: 'picture_as_pdf',
	doc: 'description',
	docx: 'description',
	txt: 'article',
	md: 'article',
	xls: 'table_chart',
	xlsx: 'table_chart',
	csv: 'table_chart',
	ppt: 'slideshow',
	pptx: 'slideshow',
	zip: 'folder_zip',
	rar: 'folder_zip',
	'7z': 'folder_zip',
};

// Left pane, bottom: a look at the file picked in the list, with its old and new name.
const Preview = ({ file, source }) => {
	const [failed, setFailed] = React.useState(false);
	const type = file ? file.type.toLowerCase() : '';
	const url = file && source ? previewUrl(source, `${file.originalName}.${file.type}`) : null;
	React.useEffect(() => setFailed(false), [url]);

	let media;
	if (!file) media = null;
	else if (url && !failed && IMAGE.includes(type))
		media = <img key={url} src={url} alt='' draggable={false} onError={() => setFailed(true)} />;
	else if (url && !failed && VIDEO.includes(type))
		media = <video key={url} src={url} muted controls preload='metadata' onError={() => setFailed(true)} />;
	else
		media = (
			<div className='preview-icon'>
				<i className='material-icons'>
					{AUDIO.includes(type) ? 'audio_file' : VIDEO.includes(type) ? 'movie' : ICONS[type] || 'insert_drive_file'}
				</i>
				<span className='pill'>{file.type}</span>
			</div>
		);

	return (
		<section id='configure-preview' className='pane'>
			<div className='section-title'>Preview</div>
			{file ? (
				<div className='preview-body'>
					<div className='preview-media'>{media}</div>
					<dl className='preview-details'>
						<dt>Now</dt>
						<dd title={`${file.originalName}.${file.type}`}>{`${file.originalName}.${file.type}`}</dd>
						<dt>New</dt>
						<dd className='new' title={`${file.newName || file.originalName}.${file.type}`}>
							{`${file.newName || file.originalName}.${file.type}`}
						</dd>
						<dt>Size</dt>
						<dd>{file.size}</dd>
					</dl>
				</div>
			) : (
				<p className='pane-hint'>Click a file to preview it.</p>
			)}
		</section>
	);
};

Preview.propTypes = {
	file: PropTypes.object,
	source: PropTypes.string.isRequired,
};

const mapStateToProps = state => {
	const { data, previewId, source } = state.rename.files;
	const file = data.find(item => item.id === previewId) || data[0] || null;
	return { file, source: source || '' };
};

export default connect(mapStateToProps)(Preview);
