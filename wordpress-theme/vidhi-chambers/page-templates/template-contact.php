<?php
/**
 * Template Name: Contact Chambers
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

get_header();
?>
<section class="bg-navy text-white py-5">
	<div class="container">
		<h1 class="font-serif-editorial mb-2"><?php the_title(); ?></h1>
	</div>
</section>
<section class="py-5 bg-light">
	<div class="container">
		<?php vc_render_breadcrumbs(); ?>
		<div class="row g-5">
			<div class="col-lg-5">
				<div class="bg-white border p-4">
					<h2 class="h4 font-serif-editorial text-navy mb-3"><?php esc_html_e( 'Chamber Details', 'vidhi-chambers' ); ?></h2>
					<p class="small"><strong><?php esc_html_e( 'Address:', 'vidhi-chambers' ); ?></strong><br /><?php echo esc_html( get_theme_mod( 'vc_office_address', '' ) ); ?></p>
					<p class="small"><strong><?php esc_html_e( 'Phone:', 'vidhi-chambers' ); ?></strong> <?php echo esc_html( get_theme_mod( 'vc_phone', '' ) ); ?></p>
					<p class="small"><strong><?php esc_html_e( 'Email:', 'vidhi-chambers' ); ?></strong> <?php echo esc_html( get_theme_mod( 'vc_email', '' ) ); ?></p>
					<p class="small mb-0"><strong><?php esc_html_e( 'Timings:', 'vidhi-chambers' ); ?></strong> <?php echo esc_html( get_theme_mod( 'vc_office_hours', '' ) ); ?></p>
				</div>
			</div>
			<div class="col-lg-7">
				<?php get_template_part( 'template-parts/enquiry-form' ); ?>
			</div>
		</div>
	</div>
</section>
<?php
get_footer();
