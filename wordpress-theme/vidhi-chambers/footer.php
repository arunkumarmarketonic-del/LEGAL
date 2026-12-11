<?php
/**
 * Footer Template
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$vc_address = get_theme_mod( 'vc_office_address', 'Chamber No. 412, Tolstoy Marg, Connaught Place, New Delhi 110001' );
$vc_phone   = get_theme_mod( 'vc_phone', '+91 11 4000 2840' );
$vc_email   = get_theme_mod( 'vc_email', 'chambers@vidhichambers.example' );
?>
</main>
<footer class="vc-footer text-light pt-5 pb-4">
	<div class="container">
		<div class="row g-5">
			<div class="col-lg-4">
				<h2 class="h4 font-serif-editorial text-white mb-3"><?php bloginfo( 'name' ); ?></h2>
				<p class="small text-white-50 mb-3"><?php echo esc_html( $vc_address ); ?></p>
				<p class="small mb-1"><?php echo esc_html( $vc_phone ); ?></p>
				<p class="small mb-0"><?php echo esc_html( $vc_email ); ?></p>
			</div>

			<div class="col-lg-2 col-6">
				<h3 class="h6 text-white mb-3"><?php esc_html_e( 'Chambers', 'vidhi-chambers' ); ?></h3>
				<?php
				wp_nav_menu(
					array(
						'theme_location' => 'footer_pages',
						'container'      => false,
						'menu_class'     => 'list-unstyled small vc-footer-links',
						'fallback_cb'    => false,
					)
				);
				?>
			</div>

			<div class="col-lg-3 col-6">
				<h3 class="h6 text-white mb-3"><?php esc_html_e( 'Practice Categories', 'vidhi-chambers' ); ?></h3>
				<ul class="list-unstyled small vc-footer-links">
					<?php
					$cats = get_terms( array( 'taxonomy' => 'service_category', 'number' => 7, 'hide_empty' => false ) );
					if ( ! is_wp_error( $cats ) ) :
						foreach ( $cats as $cat ) :
							echo '<li><a href="' . esc_url( get_term_link( $cat ) ) . '">' . esc_html( $cat->name ) . '</a></li>';
						endforeach;
					endif;
					?>
				</ul>
			</div>

			<div class="col-lg-3">
				<h3 class="h6 text-white mb-3"><?php esc_html_e( 'Legal Compliance', 'vidhi-chambers' ); ?></h3>
				<p class="small text-white-50">
					<?php esc_html_e( 'Maintained strictly for informational reference in accordance with Rule 36 of the Bar Council of India Rules.', 'vidhi-chambers' ); ?>
				</p>
			</div>
		</div>

		<div class="border-top border-secondary mt-5 pt-3 d-flex flex-column flex-sm-row justify-content-between small text-white-50">
			<span>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?>.</span>
			<span><?php esc_html_e( 'Advocates & Legal Counsel', 'vidhi-chambers' ); ?></span>
		</div>
	</div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
