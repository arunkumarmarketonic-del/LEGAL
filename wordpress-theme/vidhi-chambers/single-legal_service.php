<?php
/**
 * Reusable Individual Legal Service Detail Template
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

get_header();

while ( have_posts() ) :
	the_post();
	$intro      = (string) get_post_meta( get_the_ID(), '_vc_service_intro', true );
	$provisions = array_filter( array_map( 'trim', explode( "\n", (string) get_post_meta( get_the_ID(), '_vc_service_provisions', true ) ) ) );
	$procedures = array_filter( array_map( 'trim', explode( "\n", (string) get_post_meta( get_the_ID(), '_vc_service_procedures', true ) ) ) );
	$faq_q      = (string) get_post_meta( get_the_ID(), '_vc_service_faq_q', true );
	$faq_a      = (string) get_post_meta( get_the_ID(), '_vc_service_faq_a', true );
	?>
	<section class="bg-navy text-white py-5">
		<div class="container">
			<h1 class="font-serif-editorial mb-2"><?php the_title(); ?></h1>
			<p class="small text-light opacity-75 mb-0"><?php echo esc_html( get_the_excerpt() ); ?></p>
		</div>
	</section>

	<section class="py-5 bg-white">
		<div class="container">
			<?php vc_render_breadcrumbs(); ?>
			<div class="row g-5">
				<div class="col-lg-8">
					<?php if ( has_post_thumbnail() ) : ?>
						<div class="mb-4 border"><?php the_post_thumbnail( 'large', array( 'class' => 'img-fluid w-100' ) ); ?></div>
					<?php endif; ?>

					<?php if ( $intro ) : ?>
						<h2 class="h4 font-serif-editorial text-navy"><?php esc_html_e( 'Introduction', 'vidhi-chambers' ); ?></h2>
						<p><?php echo esc_html( $intro ); ?></p>
					<?php endif; ?>

					<div class="mt-4"><?php the_content(); ?></div>

					<?php if ( ! empty( $provisions ) ) : ?>
						<div class="bg-light border p-4 mt-4">
							<h3 class="h5 font-serif-editorial text-navy"><?php esc_html_e( 'Relevant Legal Information', 'vidhi-chambers' ); ?></h3>
							<ul class="small mb-0">
								<?php foreach ( $provisions as $prov ) : ?>
									<li><?php echo esc_html( $prov ); ?></li>
								<?php endforeach; ?>
							</ul>
						</div>
					<?php endif; ?>

					<?php if ( ! empty( $procedures ) ) : ?>
						<div class="border p-4 mt-4">
							<h3 class="h5 font-serif-editorial text-navy"><?php esc_html_e( 'Procedural Outline', 'vidhi-chambers' ); ?></h3>
							<ol class="small mb-0">
								<?php foreach ( $procedures as $proc ) : ?>
									<li><?php echo esc_html( $proc ); ?></li>
								<?php endforeach; ?>
							</ol>
						</div>
					<?php endif; ?>

					<?php if ( $faq_q && $faq_a ) : ?>
						<div class="border p-4 mt-4">
							<h3 class="h5 font-serif-editorial text-navy"><?php esc_html_e( 'Frequently Asked Question', 'vidhi-chambers' ); ?></h3>
							<p class="fw-semibold mb-1"><?php echo esc_html( $faq_q ); ?></p>
							<p class="small text-muted mb-0"><?php echo esc_html( $faq_a ); ?></p>
						</div>
					<?php endif; ?>
				</div>

				<aside class="col-lg-4">
					<?php get_template_part( 'template-parts/enquiry-form' ); ?>
				</aside>
			</div>
		</div>
	</section>
	<?php
endwhile;

get_footer();
