<?php
/**
 * WordPress Customizer Settings for Firm Details, Contact Info & BCI Disclaimer
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function vc_customize_register( WP_Customize_Manager $wp_customize ): void {
	$wp_customize->add_section(
		'vc_chambers_settings',
		array(
			'title'    => __( 'Chambers Contact & Compliance', 'vidhi-chambers' ),
			'priority' => 30,
		)
	);

	$fields = array(
		'vc_phone'            => array( __( 'Chamber Phone', 'vidhi-chambers' ), '+91 11 4000 2840' ),
		'vc_email'            => array( __( 'Chamber Public Email', 'vidhi-chambers' ), 'chambers@vidhichambers.example' ),
		'vc_admin_email'      => array( __( 'Enquiry Notification Email', 'vidhi-chambers' ), get_option( 'admin_email' ) ),
		'vc_office_address'   => array( __( 'Office Address', 'vidhi-chambers' ), 'Chamber No. 412, Tolstoy Marg, Connaught Place, New Delhi 110001' ),
		'vc_office_hours'     => array( __( 'Office Hours', 'vidhi-chambers' ), 'Mon–Sat · 09:30 AM – 06:30 PM IST' ),
		'vc_hero_headline'    => array( __( 'Homepage Hero Headline', 'vidhi-chambers' ), 'Principled Legal Counsel Across Litigation & Advisory' ),
		'vc_hero_subtitle'    => array( __( 'Homepage Hero Subtitle', 'vidhi-chambers' ), 'Structured legal representation before Indian courts and tribunals in compliance with Bar Council of India rules.' ),
		'vc_bci_disclaimer'   => array( __( 'BCI Rule 36 Disclaimer', 'vidhi-chambers' ), 'Information on this website is solely for informational purposes upon visitor request and does not constitute advertisement or solicitation.' ),
	);

	foreach ( $fields as $key => $config ) {
		$wp_customize->add_setting(
			$key,
			array(
				'default'           => $config[1],
				'sanitize_callback' => 'sanitize_text_field',
			)
		);
		$wp_customize->add_control(
			$key,
			array(
				'label'   => $config[0],
				'section' => 'vc_chambers_settings',
				'type'    => str_contains( $key, 'disclaimer' ) || str_contains( $key, 'subtitle' ) ? 'textarea' : 'text',
			)
		);
	}
}
add_action( 'customize_register', 'vc_customize_register' );
