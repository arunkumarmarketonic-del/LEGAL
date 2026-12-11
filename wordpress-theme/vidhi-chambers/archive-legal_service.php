<?php
/**
 * Searchable & Category-Filterable Legal Services Directory Archive
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

get_header();

$categories = get_terms( array( 'taxonomy' => 'service_category', 'hide_empty' => false ) );
?>
<section class="bg-navy text-white py-5">
	<div class="container">
		<h1 class="font-serif-editorial mb-2"><?php esc_html_e( 'Legal Services Directory', 'vidhi-chambers' ); ?></h1>
		<p class="small text-light opacity-75 mb-0"><?php esc_html_e( 'Search and filter across all 18 legal practice categories.', 'vidhi-chambers' ); ?></p>
	</div>
</section>

<section class="py-5 bg-light">
	<div class="container">
		<?php vc_render_breadcrumbs(); ?>

		<div class="row g-4">
			<aside class="col-lg-4">
				<div class="bg-white border p-4">
					<h2 class="h5 font-serif-editorial text-navy pb-2 border-bottom"><?php esc_html_e( 'Categories', 'vidhi-chambers' ); ?></h2>
					<div class="d-grid gap-1 mt-3">
						<button type="button" class="btn btn-sm btn-navy text-start vc-cat-filter" data-cat="all"><?php esc_html_e( 'All Categories', 'vidhi-chambers' ); ?></button>
						<?php if ( ! is_wp_error( $categories ) ) : ?>
							<?php foreach ( $categories as $cat ) : ?>
								<button type="button" class="btn btn-sm btn-outline-secondary text-start vc-cat-filter" data-cat="<?php echo esc_attr( $cat->slug ); ?>">
									<?php echo esc_html( $cat->name ); ?>
								</button>
							<?php endforeach; ?>
						<?php endif; ?>
					</div>
				</div>
			</aside>

			<div class="col-lg-8">
				<div class="bg-white border p-3 mb-4">
					<input type="search" id="vc-service-search" class="form-control" placeholder="<?php esc_attr_e( 'Search legal services...', 'vidhi-chambers' ); ?>" />
				</div>

				<div class="row g-4" id="vc-services-grid">
					<?php if ( have_posts() ) : ?>
						<?php while ( have_posts() ) : the_post(); ?>
							<?php
							$terms = get_the_terms( get_the_ID(), 'service_category' );
							$slugs = is_array( $terms ) ? wp_list_pluck( $terms, 'slug' ) : array();
							?>
							<div class="col-md-6 vc-service-card" data-cats="<?php echo esc_attr( implode( ',', $slugs ) ); ?>" data-title="<?php echo esc_attr( strtolower( get_the_title() . ' ' . get_the_excerpt() ) ); ?>">
								<div class="bg-white border p-4 h-100 d-flex flex-column justify-content-between">
									<div>
										<h3 class="h5 font-serif-editorial text-navy"><?php the_title(); ?></h3>
										<p class="small text-muted"><?php echo esc_html( get_the_excerpt() ); ?></p>
									</div>
									<a href="<?php the_permalink(); ?>" class="small fw-semibold text-navy text-decoration-none">
										<?php esc_html_e( 'View Service →', 'vidhi-chambers' ); ?>
									</a>
								</div>
							</div>
						<?php endwhile; ?>
					<?php else : ?>
						<div class="col-12"><p class="text-muted"><?php esc_html_e( 'No legal services published yet.', 'vidhi-chambers' ); ?></p></div>
					<?php endif; ?>
				</div>
			</div>
		</div>
	</div>
</section>
<?php
get_footer();
