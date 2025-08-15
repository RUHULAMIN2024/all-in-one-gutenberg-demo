<?php
// This file is generated. Do not modify it manually.
return array(
	'all-in-one-gutenberg-demo' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/all-in-one-gutenberg-demo',
		'version' => '0.1.0',
		'title' => 'All In One Gutenberg Demo',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'attributes' => array(
			'content' => array(
				'type' => 'string',
				'source' => 'html',
				'selector' => 'div.aiogd-content'
			),
			'alignment' => array(
				'type' => 'string',
				'default' => 'none'
			),
			'matrixAlignment' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'color' => array(
				'type' => 'string',
				'default' => '#222222'
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'gradient' => array(
				'type' => 'string'
			),
			'padding' => array(
				'type' => 'object',
				'default' => array(
					'top' => '20px',
					'right' => '20px',
					'bottom' => '20px',
					'left' => '20px'
				)
			),
			'border' => array(
				'type' => 'object',
				'default' => array(
					'color' => '#e0e0e0',
					'radius' => '12px',
					'width' => '1px',
					'style' => 'solid'
				)
			),
			'fontSize' => array(
				'type' => 'number',
				'default' => 18
			),
			'unit' => array(
				'type' => 'string',
				'default' => 'px'
			),
			'columns' => array(
				'type' => 'number',
				'default' => 2
			),
			'enabled' => array(
				'type' => 'boolean',
				'default' => true
			),
			'choice' => array(
				'type' => 'string',
				'default' => 'a'
			),
			'tokens' => array(
				'type' => 'array',
				'default' => array(
					
				)
			),
			'date' => array(
				'type' => 'string'
			),
			'mediaID' => array(
				'type' => 'number'
			),
			'mediaURL' => array(
				'type' => 'string'
			),
			'notice' => array(
				'type' => 'string',
				'default' => 'Welcome to the All-in-One Demo!'
			)
		),
		'textdomain' => 'all-in-one-gutenberg-demo',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
