<?php
/**
 * Standard Page Template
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
			<h1 class="font-serif-editorial mb-0"><?php the_title(); ?></h1>
		</div>
	</section>
	<section class="py-5 bg-white">
		<div class="container">
			<?php vc_render_breadcrumbs(); ?>
			<div class="col-lg-9">
				<?php the_content(); ?>
			</div>
		</div>
	</section>
	<?php
endwhile;
get_footer();
