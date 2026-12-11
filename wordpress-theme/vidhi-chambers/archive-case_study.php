<?php
/**
 * Anonymized Representative Case Studies Archive Template
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

get_header();
?>
<section class="bg-navy text-white py-5">
	<div class="container">
		<h1 class="font-serif-editorial mb-2"><?php esc_html_e( 'About Our Case Studies', 'vidhi-chambers' ); ?></h1>
		<p class="small text-light opacity-75 mb-0">
			<?php esc_html_e( 'Anonymized procedural summaries published strictly for statutory awareness in accordance with Bar Council of India Rule 36.', 'vidhi-chambers' ); ?>
		</p>
	</div>
</section>
<section class="py-5 bg-light">
	<div class="container">
		<?php vc_render_breadcrumbs(); ?>
		<div class="row g-4">
			<?php if ( have_posts() ) : ?>
				<?php while ( have_posts() ) : the_post(); ?>
					<div class="col-md-6">
						<article class="bg-white border p-4 h-100 d-flex flex-column justify-content-between">
							<div>
								<h2 class="h5 font-serif-editorial text-navy"><?php the_title(); ?></h2>
								<p class="small text-muted"><?php echo esc_html( get_the_excerpt() ); ?></p>
							</div>
							<a href="<?php the_permalink(); ?>" class="small fw-semibold text-navy text-decoration-none">
								<?php esc_html_e( 'Read Case Brief →', 'vidhi-chambers' ); ?>
							</a>
						</article>
					</div>
				<?php endwhile; ?>
			<?php else : ?>
				<div class="col-12"><p class="text-muted"><?php esc_html_e( 'No case studies published yet.', 'vidhi-chambers' ); ?></p></div>
			<?php endif; ?>
		</div>
	</div>
</section>
<?php
get_footer();
