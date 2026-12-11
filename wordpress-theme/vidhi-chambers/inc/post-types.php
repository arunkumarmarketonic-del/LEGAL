<?php
/**
 * Register Custom Post Types and Taxonomies
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function vc_register_cpts_and_taxonomies(): void {
	// Taxonomy: Service Categories (18 initial categories seeded on activation).
	register_taxonomy(
		'service_category',
		array( 'legal_service' ),
		array(
			'labels'            => array(
				'name'          => __( 'Service Categories', 'vidhi-chambers' ),
				'singular_name' => __( 'Service Category', 'vidhi-chambers' ),
			),
			'hierarchical'      => true,
			'show_ui'           => true,
			'show_admin_column' => true,
			'show_in_rest'      => true,
			'rewrite'           => array( 'slug' => 'service-category' ),
		)
	);

	// 1. Legal Services CPT.
	register_post_type(
		'legal_service',
		array(
			'labels'       => array(
				'name'          => __( 'Legal Services', 'vidhi-chambers' ),
				'singular_name' => __( 'Legal Service', 'vidhi-chambers' ),
				'add_new_item'  => __( 'Add New Legal Service', 'vidhi-chambers' ),
			),
			'public'       => true,
			'has_archive'  => 'services',
			'rewrite'      => array( 'slug' => 'services', 'with_front' => false ),
			'menu_icon'    => 'dashicons-portfolio',
			'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt', 'revisions' ),
			'show_in_rest' => true,
		)
	);

	// 2. Practice Areas CPT.
	register_post_type(
		'practice_area',
		array(
			'labels'       => array(
				'name'          => __( 'Practice Areas', 'vidhi-chambers' ),
				'singular_name' => __( 'Practice Area', 'vidhi-chambers' ),
			),
			'public'       => true,
			'has_archive'  => 'practice-areas',
			'menu_icon'    => 'dashicons-building',
			'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt', 'page-attributes' ),
			'show_in_rest' => true,
		)
	);

	// 3. Advocates / Team Members CPT.
	register_post_type(
		'advocate',
		array(
			'labels'       => array(
				'name'          => __( 'Advocates & Team', 'vidhi-chambers' ),
				'singular_name' => __( 'Advocate', 'vidhi-chambers' ),
			),
			'public'       => true,
			'has_archive'  => 'advocates',
			'menu_icon'    => 'dashicons-businessman',
			'supports'     => array( 'title', 'editor', 'thumbnail', 'page-attributes' ),
			'show_in_rest' => true,
		)
	);

	// 4. Legal Resources / Articles CPT.
	register_post_type(
		'legal_article',
		array(
			'labels'       => array(
				'name'          => __( 'Legal Resources', 'vidhi-chambers' ),
				'singular_name' => __( 'Legal Article', 'vidhi-chambers' ),
			),
			'public'       => true,
			'has_archive'  => 'resources',
			'rewrite'      => array( 'slug' => 'resources', 'with_front' => false ),
			'menu_icon'    => 'dashicons-media-document',
			'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt', 'author' ),
			'taxonomies'   => array( 'category' ),
			'show_in_rest' => true,
		)
	);

	// 5. FAQs CPT.
	register_post_type(
		'legal_faq',
		array(
			'labels'       => array(
				'name'          => __( 'FAQs', 'vidhi-chambers' ),
				'singular_name' => __( 'FAQ', 'vidhi-chambers' ),
			),
			'public'       => true,
			'has_archive'  => false,
			'menu_icon'    => 'dashicons-editor-help',
			'supports'     => array( 'title', 'editor', 'page-attributes' ),
			'show_in_rest' => true,
		)
	);

	// 6. Case Studies (Anonymized Matter Briefs) CPT.
	register_post_type(
		'case_study',
		array(
			'labels'       => array(
				'name'          => __( 'Case Studies', 'vidhi-chambers' ),
				'singular_name' => __( 'Case Study', 'vidhi-chambers' ),
			),
			'public'       => true,
			'has_archive'  => 'case-studies',
			'rewrite'      => array( 'slug' => 'case-studies', 'with_front' => false ),
			'menu_icon'    => 'dashicons-analytics',
			'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt', 'revisions' ),
			'taxonomies'   => array( 'service_category' ),
			'show_in_rest' => true,
		)
	);
}
add_action( 'init', 'vc_register_cpts_and_taxonomies' );

/**
 * Seed the 18 initial service categories on theme activation.
 */
function vc_seed_initial_service_categories(): void {
	vc_register_cpts_and_taxonomies();

	$categories = array(
		'Civil Law',
		'Criminal Law',
		'Family Law',
		'Divorce and Matrimonial Matters',
		'Property and Real Estate Law',
		'Corporate and Business Law',
		'Consumer Protection Law',
		'Banking and Finance Law',
		'Cheque Bounce Matters',
		'Arbitration and Mediation',
		'Labour and Employment Law',
		'Cyber Law',
		'Constitutional Law',
		'Writ Petitions',
		'Documentation and Legal Drafting',
		'Legal Notices',
		'Bail Matters',
		'Contract and Agreement Matters',
	);

	foreach ( $categories as $cat_name ) {
		if ( ! term_exists( $cat_name, 'service_category' ) ) {
			wp_insert_term( $cat_name, 'service_category' );
		}
	}

	flush_rewrite_rules();
}
add_action( 'after_switch_theme', 'vc_seed_initial_service_categories' );
