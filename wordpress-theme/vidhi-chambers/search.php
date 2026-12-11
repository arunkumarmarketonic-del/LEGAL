<?php
/**
 * Search Results Template
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

get_header();
?>
<section class="bg-navy text-white py-5">
	<div class="container">
		<h1 class="font-serif-editorial mb-0">
			<?php printf( esc_html__( 'Search Results for: %s', 'vidhi-chambers' ), esc_html( get_search_query() ) ); ?>
		</h1>
	</div>
</section>
<section class="py-5 bg-light">
	<div class="container">
		<?php vc_render_breadcrumbs(); ?>
		<?php get_search_form(); ?>
		<div class="row g-4 mt-2">
			<?php if ( have_posts() ) : ?>
				<?php while ( have_posts() ) : the_post(); ?>
					<div class="col-md-6">
						<div class="bg-white border p-4 h-100">
							<h2 class="h5 font-serif-editorial text-navy"><a href="<?php the_permalink(); ?>" class="text-decoration-none text-navy"><?php the_title(); ?></a></h2>
							<p class="small text-muted mb-0"><?php echo esc_html( get_the_excerpt() ); ?></p>
						</div>
					</div>
				<?php endwhile; ?>
			<?php else : ?>
				<div class="col-12"><p class="text-muted"><?php esc_html_e( 'No matching legal services or articles found.', 'vidhi-chambers' ); ?></p></div>
			<?php endif; ?>
		</div>
	</div>
</section>
<?php
get_footer();
