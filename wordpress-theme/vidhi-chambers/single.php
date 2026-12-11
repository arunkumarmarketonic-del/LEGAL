<?php
/**
 * Single Post / Legal Resource Article Template
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

get_header();
while ( have_posts() ) :
	the_post();
	?>
	<section class="bg-navy text-white py-5">
		<div class="container">
			<p class="small text-gold mb-2"><?php echo esc_html( get_the_date() ); ?> &middot; <?php the_author(); ?></p>
			<h1 class="font-serif-editorial mb-0"><?php the_title(); ?></h1>
		</div>
	</section>
	<section class="py-5 bg-white">
		<div class="container">
			<?php vc_render_breadcrumbs(); ?>
			<article class="col-lg-8">
				<?php if ( has_post_thumbnail() ) : ?>
					<div class="mb-4 border"><?php the_post_thumbnail( 'large', array( 'class' => 'img-fluid w-100' ) ); ?></div>
				<?php endif; ?>
				<?php the_content(); ?>
			</article>
		</div>
	</section>
	<?php
endwhile;
get_footer();
