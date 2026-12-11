<?php
/**
 * Vidhi Chambers Theme Functions and Definitions
 *
 * @package Vidhi_Chambers
 * @since 1.0.0
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'VC_THEME_VERSION', '1.0.0' );
define( 'VC_THEME_DIR', get_template_directory() );
define( 'VC_THEME_URI', get_template_directory_uri() );

require_once VC_THEME_DIR . '/inc/post-types.php';
require_once VC_THEME_DIR . '/inc/meta-boxes.php';
require_once VC_THEME_DIR . '/inc/customizer.php';
require_once VC_THEME_DIR . '/inc/enquiry-handler.php';

/**
 * Theme setup: menus, thumbnails, HTML5, Gutenberg support.
 */
function vc_theme_setup(): void {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support(
		'custom-logo',
		array(
			'height'      => 64,
			'width'       => 240,
			'flex-height' => true,
			'flex-width'  => true,
		)
	);
	add_theme_support(
		'html5',
		array( 'search-form', 'comment-form', 'gallery', 'caption', 'style', 'script' )
	);
	add_theme_support( 'wp-block-styles' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'responsive-embeds' );

	register_nav_menus(
		array(
			'primary'        => __( 'Primary Navigation', 'vidhi-chambers' ),
			'footer_pages'   => __( 'Footer Pages Menu', 'vidhi-chambers' ),
			'footer_legal'   => __( 'Footer Legal & Compliance', 'vidhi-chambers' ),
		)
	);
}
add_action( 'after_setup_theme', 'vc_theme_setup' );

/**
 * Enqueue Bootstrap 5.3, Google Fonts, and Theme Assets.
 */
function vc_enqueue_assets(): void {
	wp_enqueue_style(
		'vc-google-fonts',
		'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
		array(),
		null
	);

	wp_enqueue_style(
		'bootstrap-5',
		'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css',
		array(),
		'5.3.3'
	);

	wp_enqueue_style(
		'vc-theme-style',
		VC_THEME_URI . '/assets/css/theme.css',
		array( 'bootstrap-5', 'vc-google-fonts' ),
		VC_THEME_VERSION
	);

	wp_enqueue_script(
		'bootstrap-5-bundle',
		'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js',
		array(),
		'5.3.3',
		true
	);

	wp_enqueue_script(
		'vc-theme-script',
		VC_THEME_URI . '/assets/js/theme.js',
		array(),
		VC_THEME_VERSION,
		true
	);

	wp_localize_script(
		'vc-theme-script',
		'vcAjax',
		array(
			'ajaxUrl' => admin_url( 'admin-ajax.php' ),
			'nonce'   => wp_create_nonce( 'vc_enquiry_nonce' ),
		)
	);
}
add_action( 'wp_enqueue_scripts', 'vc_enqueue_assets' );

/**
 * Output SEO Canonical & OpenGraph metadata without requiring third-party plugins.
 */
function vc_output_seo_meta(): void {
	$title       = wp_get_document_title();
	$description = get_bloginfo( 'description' );

	if ( is_singular() ) {
		$excerpt = get_the_excerpt();
		if ( ! empty( $excerpt ) ) {
			$description = wp_strip_all_tags( $excerpt );
		}
		$canonical = get_permalink();
	} else {
		$canonical = home_url( add_query_arg( array(), $GLOBALS['wp']->request ?? '' ) );
	}

	echo '<link rel="canonical" href="' . esc_url( $canonical ) . '" />' . "\n";
	echo '<meta name="description" content="' . esc_attr( mb_substr( $description, 0, 160 ) ) . '" />' . "\n";
	echo '<meta property="og:title" content="' . esc_attr( $title ) . '" />' . "\n";
	echo '<meta property="og:description" content="' . esc_attr( mb_substr( $description, 0, 160 ) ) . '" />' . "\n";
	echo '<meta property="og:type" content="' . ( is_singular() ? 'article' : 'website' ) . '" />' . "\n";
	echo '<meta property="og:url" content="' . esc_url( $canonical ) . '" />' . "\n";
}
add_action( 'wp_head', 'vc_output_seo_meta', 5 );

/**
 * Breadcrumbs helper.
 */
function vc_render_breadcrumbs(): void {
	if ( is_front_page() ) {
		return;
	}
	echo '<nav aria-label="Breadcrumb" class="vc-breadcrumbs mb-4"><ol class="breadcrumb mb-0 small">';
	echo '<li class="breadcrumb-item"><a href="' . esc_url( home_url( '/' ) ) . '">' . esc_html__( 'Home', 'vidhi-chambers' ) . '</a></li>';
	if ( is_post_type_archive( 'legal_service' ) ) {
		echo '<li class="breadcrumb-item active">' . esc_html__( 'Legal Services', 'vidhi-chambers' ) . '</li>';
	} elseif ( is_singular( 'legal_service' ) ) {
		echo '<li class="breadcrumb-item"><a href="' . esc_url( get_post_type_archive_link( 'legal_service' ) ) . '">' . esc_html__( 'Legal Services', 'vidhi-chambers' ) . '</a></li>';
		echo '<li class="breadcrumb-item active">' . esc_html( get_the_title() ) . '</li>';
	} elseif ( is_singular( 'legal_article' ) || is_single() ) {
		echo '<li class="breadcrumb-item"><a href="' . esc_url( get_post_type_archive_link( 'legal_article' ) ) . '">' . esc_html__( 'Legal Resources', 'vidhi-chambers' ) . '</a></li>';
		echo '<li class="breadcrumb-item active">' . esc_html( get_the_title() ) . '</li>';
	} else {
		echo '<li class="breadcrumb-item active">' . esc_html( get_the_title() ) . '</li>';
	}
	echo '</ol></nav>';
}
