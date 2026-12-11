<?php
/**
 * Template Name: Our Advocates / Team
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

get_header();
?>
<section class="bg-navy text-white py-5">
	<div class="container">
		<h1 class="font-serif-editorial mb-0"><?php the_title(); ?></h1>
	</div>
</section>
<section class="py-5 bg-light">
	<div class="container">
		<?php vc_render_breadcrumbs(); ?>
		<div class="row g-4">
			<?php
			$adv_q = new WP_Query(
				array(
					'post_type'      => 'advocate',
					'posts_per_page' => -1,
					'meta_key'       => '_vc_adv_verified',
					'meta_value'     => '1',
				)
			);
			if ( $adv_q->have_posts() ) :
				while ( $adv_q->have_posts() ) :
					$adv_q->the_post();
					?>
					<div class="col-md-4">
						<div class="bg-white border p-4 h-100">
							<?php if ( has_post_thumbnail() ) : ?>
								<div class="mb-3"><?php the_post_thumbnail( 'medium', array( 'class' => 'img-fluid w-100' ) ); ?></div>
							<?php endif; ?>
							<h2 class="h5 font-serif-editorial text-navy"><?php the_title(); ?></h2>
							<p class="small text-gold fw-semibold mb-1"><?php echo esc_html( (string) get_post_meta( get_the_ID(), '_vc_adv_designation', true ) ); ?></p>
							<p class="small text-muted mb-1"><?php echo esc_html( (string) get_post_meta( get_the_ID(), '_vc_adv_qualifications', true ) ); ?></p>
							<p class="small text-muted mb-3"><?php echo esc_html( (string) get_post_meta( get_the_ID(), '_vc_adv_enrolment', true ) ); ?></p>
							<div class="small"><?php the_content(); ?></div>
						</div>
					</div>
					<?php
				endwhile;
				wp_reset_postdata();
			endif;
			?>
		</div>
	</div>
</section>
<?php
get_footer();
