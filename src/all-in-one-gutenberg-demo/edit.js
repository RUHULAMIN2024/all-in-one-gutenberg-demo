import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	BlockControls,
	RichText,
	InnerBlocks,
	MediaUpload,
	MediaUploadCheck,
	AlignmentToolbar,
} from '@wordpress/block-editor';

import {
	PanelBody,
	TextControl,
	ColorPicker,
	RangeControl,
	ToggleControl,
	SelectControl,
	RadioControl,
	Button,
	ButtonGroup,
	Modal,
	Notice,
	TabPanel,
} from '@wordpress/components';

import { useState } from '@wordpress/element';

export default function Edit({ attributes, setAttributes }) {
	const {
		content,
		alignment,
		color,
		backgroundColor,
		fontSize,
		unit,
		columns,
		enabled,
		choice,
		date,
		mediaID,
		mediaURL,
		notice,
	} = attributes;

	const blockProps = useBlockProps({
		style: {
			color,
			background: backgroundColor,
			fontSize: `${fontSize}${unit}`,
			textAlign: alignment,
		},
	});

	const [isModalOpen, setIsModalOpen] = useState(false);

	return (
		<>
			{/* Toolbar */}
			<BlockControls>
				<AlignmentToolbar
					value={alignment}
					onChange={(newAlign) => setAttributes({ alignment: newAlign })}
				/>
			</BlockControls>

			{/* Sidebar Inspector */}
			<InspectorControls>
				<PanelBody title={__('Text & Colors', 'all-in-one-gutenberg-demo')} initialOpen={true}>
					<TextControl
						label={__('Text', 'all-in-one-gutenberg-demo')}
						value={content}
						onChange={(val) => setAttributes({ content: val })}
					/>
					<ColorPicker
						color={color}
						onChangeComplete={(val) => setAttributes({ color: val.hex })}
						disableAlpha
					/>
				</PanelBody>

				<PanelBody title={__('Other Settings', 'all-in-one-gutenberg-demo')}>
					<RangeControl
						label={__('Font Size', 'all-in-one-gutenberg-demo')}
						value={fontSize}
						onChange={(val) => setAttributes({ fontSize: val })}
						min={10}
						max={50}
					/>
					<ToggleControl
						label={__('Enable Feature', 'all-in-one-gutenberg-demo')}
						checked={enabled}
						onChange={(val) => setAttributes({ enabled: val })}
					/>
					<SelectControl
						label={__('Choice', 'all-in-one-gutenberg-demo')}
						value={choice}
						options={[
							{ label: 'Option A', value: 'a' },
							{ label: 'Option B', value: 'b' },
						]}
						onChange={(val) => setAttributes({ choice: val })}
					/>
					<RadioControl
						label={__('Radio Choice', 'all-in-one-gutenberg-demo')}
						selected={choice}
						options={[
							{ label: 'A', value: 'a' },
							{ label: 'B', value: 'b' },
						]}
						onChange={(val) => setAttributes({ choice: val })}
					/>
				</PanelBody>
			</InspectorControls>

			{/* Main Editor */}
			<div {...blockProps}>
				<Notice status="info" isDismissible={false}>
					{notice}
				</Notice>

				<RichText
					tagName="div"
					className="aiogd-content"
					value={content}
					onChange={(val) => setAttributes({ content: val })}
					placeholder={__('Write something...', 'all-in-one-gutenberg-demo')}
				/>

				<InnerBlocks />

				{/* Media Upload */}
				<MediaUploadCheck>
					<MediaUpload
						onSelect={(media) =>
							setAttributes({ mediaID: media.id, mediaURL: media.url })
						}
						allowedTypes={['image']}
						render={({ open }) => (
							<Button onClick={open} variant="secondary">
								{__('Upload Image', 'all-in-one-gutenberg-demo')}
							</Button>
						)}
					/>
				</MediaUploadCheck>
				{mediaURL && <img src={mediaURL} alt="" style={{ maxWidth: '100%' }} />}

				{/* Modal */}
				<Button onClick={() => setIsModalOpen(true)} variant="primary">
					Open Modal
				</Button>
				{isModalOpen && (
					<Modal title="Example Modal" onRequestClose={() => setIsModalOpen(false)}>
						<p>{__('This is a simple modal content.', 'all-in-one-gutenberg-demo')}</p>
						<Button onClick={() => setIsModalOpen(false)}>Close</Button>
					</Modal>
				)}

				{/* Tab Panel */}
				<TabPanel
					tabs={[
						{ name: 'design', title: 'Design', className: 'tab-design' },
						{ name: 'content', title: 'Content', className: 'tab-content' },
					]}
				>
					{(tab) => <div>{__('Current Tab:', 'all-in-one-gutenberg-demo')} {tab.title}</div>}
				</TabPanel>

				{/* Buttons */}
				<ButtonGroup>
					<Button variant="primary">Primary</Button>
					<Button variant="secondary">Secondary</Button>
				</ButtonGroup>
			</div>
		</>
	);
}
