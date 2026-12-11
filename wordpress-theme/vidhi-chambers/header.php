<?php
/**
 * Header Template
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$vc_phone      = get_theme_mod( 'vc_phone', '+91 11 4000 2840' );
$vc_email      = get_theme_mod( 'vc_email', 'chambers@vidhichambers.example' );
$vc_hours      = get_theme_mod( 'vc_office_hours', 'Mon–Sat · 09:30 AM – 06:30 PM IST' );
$vc_disclaimer = get_theme_mod( 'vc_bci_disclaimer', 'Information on this website is solely for informational purposes upon visitor request and does not constitute advertisement or solicitation.' );
$service_cats  = get_terms( array( 'taxonomy' => 'service_category', 'hide_empty' => false ) );
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<!-- BCI Rule 36 Non-Blocking Disclosure -->
<div id="vc-bci-notice" class="vc-bci-bar py-2 px-3 small text-light d-none">
	<div class="container d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-2">
		<span>
			<strong class="text-gold"><?php esc_html_e( 'Bar Council of India Notice:', 'vidhi-chambers' ); ?></strong>
			<?php echo esc_html( $vc_disclaimer ); ?>
		</span>
		<button type="button" id="vc-bci-ack" class="btn btn-sm btn-gold flex-shrink-0">
			<?php esc_html_e( 'I Acknowledge & Continue', 'vidhi-chambers' ); ?>
		</button>
	</div>
</div>

<!-- Top Contact Information Bar -->
<div class="vc-top-bar py-2 d-none d-md-block">
	<div class="container d-flex justify-content-between align-items-center small">
		<div class="d-flex gap-4">
			<span><?php echo esc_html( $vc_phone ); ?></span>
			<span><?php echo esc_html( $vc_email ); ?></span>
		</div>
		<span class="text-white-50"><?php echo esc_html( $vc_hours ); ?></span>
	</div>
</div>

<!-- Sticky Navigation Header -->
<header class="sticky-top bg-white border-bottom">
	<nav class="navbar navbar-expand-lg py-3" aria-label="<?php esc_attr_e( 'Primary Navigation', 'vidhi-chambers' ); ?>">
		<div class="container">
			<a class="navbar-brand font-serif-editorial fw-semibold text-navy" href="<?php echo esc_url( home_url( '/' ) ); ?>">
				<?php
				if ( has_custom_logo() ) {
					the_custom_logo();
				} else {
					bloginfo( 'name' );
				}
				?>
			</a>

			<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#vcPrimaryNav" aria-controls="vcPrimaryNav" aria-expanded="false" aria-label="<?php esc_attr_e( 'Toggle navigation', 'vidhi-chambers' ); ?>">
				<span class="navbar-toggler-icon"></span>
			</button>

			<div class="collapse navbar-collapse" id="vcPrimaryNav">
				<ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">
					<li class="nav-item"><a class="nav-link" href="<?php echo esc_url( home_url( '/about-us/' ) ); ?>"><?php esc_html_e( 'About Us', 'vidhi-chambers' ); ?></a></li>
					<li class="nav-item dropdown position-static">
						<a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown" aria-expanded="false">
							<?php esc_html_e( 'Practice Areas', 'vidhi-chambers' ); ?>
						</a>
						<div class="dropdown-menu w-100 border-0 border-bottom shadow-sm py-4">
							<div class="container">
								<div class="row g-2">
									<?php if ( ! is_wp_error( $service_cats ) && ! empty( $service_cats ) ) : ?>
										<?php foreach ( $service_cats as $cat ) : ?>
											<div class="col-6 col-md-4 col-lg-2">
												<a class="dropdown-item small px-2 py-1" href="<?php echo esc_url( get_term_link( $cat ) ); ?>">
													<?php echo esc_html( $cat->name ); ?>
												</a>
											</div>
										<?php endforeach; ?>
									<?php endif; ?>
								</div>
							</div>
						</div>
					</li>
					<li class="nav-item"><a class="nav-link" href="<?php echo esc_url( get_post_type_archive_link( 'legal_service' ) ); ?>"><?php esc_html_e( 'Legal Services', 'vidhi-chambers' ); ?></a></li>
					<li class="nav-item"><a class="nav-link" href="<?php echo esc_url( get_post_type_archive_link( 'advocate' ) ); ?>"><?php esc_html_e( 'Our Team', 'vidhi-chambers' ); ?></a></li>
					<li class="nav-item"><a class="nav-link" href="<?php echo esc_url( get_post_type_archive_link( 'legal_article' ) ); ?>"><?php esc_html_e( 'Resources', 'vidhi-chambers' ); ?></a></li>
				</ul>

				<div class="d-flex align-items-center gap-2">
					<a href="<?php echo esc_url( home_url( '/contact-us/' ) ); ?>" class="btn btn-navy btn-sm px-4 py-2">
						<?php esc_html_e( 'Contact Chambers', 'vidhi-chambers' ); ?>
					</a>
				</div>
			</div>
		</div>
	</nav>
</header>
<main id="primary">
