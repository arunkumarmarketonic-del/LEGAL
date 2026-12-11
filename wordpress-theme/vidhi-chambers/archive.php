<?php
/**
 * Generic Archive Template (Legal Resources / Categories)
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

get_header();
?>
<section class="bg-navy text-white py-5">
	<div class="container">
		<h1 class="font-serif-editorial mb-0"><?php the_archive_title(); ?></h1>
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
								<p class="small text-muted mb-2"><?php echo esc_html( get_the_date() ); ?></p>
								<h2 class="h5 font-serif-editorial text-navy"><?php the_title(); ?></h2>
								<p class="small text-muted"><?php echo esc_html( get_the_excerpt() ); ?></p>
							</div>
							<a href="<?php the_permalink(); ?>" class="small fw-semibold text-navy text-decoration-none">
								<?php esc_html_e( 'Read Article →', 'vidhi-chambers' ); ?>
							</a>
						</article>
					</div>
				<?php endwhile; ?>
			<?php else : ?>
				<p><?php esc_html_e( 'No entries found in this archive.', 'vidhi-chambers' ); ?></p>
			<?php endif; ?>
		</div>
	</div>
</section>
<?php
get_footer();
