<?php
// This file is generated. Do not modify it manually.
return array(
	'infopanel' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'infopanel/infopanel',
		'version' => '0.1.0',
		'title' => 'Info Panel',
		'category' => 'widgets',
		'icon' => 'info',
		'description' => 'Information panel with variants: info, note, success, warning, error.',
		'supports' => array(
			'html' => false
		),
		'attributes' => array(
			'variant' => array(
				'type' => 'string',
				'default' => 'info'
			),
			'title' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'textdomain' => 'infopanel',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
