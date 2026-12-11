<?php
/**
 * Homepage Template (12-Section Dynamic Structure)
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

get_header();

$hero_title    = get_theme_mod( 'vc_hero_headline', 'Principled Legal Counsel Across Litigation & Advisory' );
$hero_subtitle = get_theme_mod( 'vc_hero_subtitle', 'Structured legal representation before Indian courts and tribunals in compliance with Bar Council of India rules.' );
?>

<!-- Hero Section -->
<section class="vc-hero text-white py-5">
	<div class="container py-lg-5">
		<div class="col-lg-8">
			<p class="text-uppercase small text-gold fw-semibold mb-3"><?php bloginfo( 'description' ); ?></p>
			<h1 class="display-4 font-serif-editorial fw-semibold mb-4"><?php echo esc_html( $hero_title ); ?></h1>
			<p class="lead text-light opacity-75 mb-4"><?php echo esc_html( $hero_subtitle ); ?></p>
			<div class="d-flex flex-wrap gap-3">
				<a href="<?php echo esc_url( get_post_type_archive_link( 'legal_service' ) ); ?>" class="btn btn-gold px-4 py-2 fw-semibold">
					<?php esc_html_e( 'Browse Legal Services', 'vidhi-chambers' ); ?>
				</a>
				<a href="<?php echo esc_url( home_url( '/contact-us/' ) ); ?>" class="btn btn-outline-light px-4 py-2">
					<?php esc_html_e( 'Contact Chambers', 'vidhi-chambers' ); ?>
				</a>
			</div>
		</div>
	</div>
</section>

<!-- Practice Areas -->
<section class="py-5 bg-light border-bottom">
	<div class="container py-lg-4">
		<h2 class="font-serif-editorial text-navy mb-4"><?php esc_html_e( 'Areas of Legal Practice', 'vidhi-chambers' ); ?></h2>
		<div class="row g-4">
			<?php
			$practice_q = new WP_Query( array( 'post_type' => 'practice_area', 'posts_per_page' => 6, 'orderby' => 'menu_order', 'order' => 'ASC' ) );
			if ( $practice_q->have_posts() ) :
				while ( $practice_q->have_posts() ) :
					$practice_q->the_post();
					?>
					<div class="col-md-6 col-lg-4">
						<div class="bg-white border p-4 h-100">
							<h3 class="h5 font-serif-editorial text-navy"><?php the_title(); ?></h3>
							<p class="small text-muted mb-0"><?php echo esc_html( get_the_excerpt() ); ?></p>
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

<!-- Legal Services Overview -->
<section class="py-5 bg-white border-bottom">
	<div class="container py-lg-4">
		<div class="d-flex justify-content-between align-items-end mb-4">
			<h2 class="font-serif-editorial text-navy mb-0"><?php esc_html_e( 'Legal Services Overview', 'vidhi-chambers' ); ?></h2>
			<a href="<?php echo esc_url( get_post_type_archive_link( 'legal_service' ) ); ?>" class="small fw-semibold text-navy">
				<?php esc_html_e( 'View Full Directory →', 'vidhi-chambers' ); ?>
			</a>
		</div>
		<div class="row g-4">
			<?php
			$srv_q = new WP_Query( array( 'post_type' => 'legal_service', 'posts_per_page' => 6 ) );
			if ( $srv_q->have_posts() ) :
				while ( $srv_q->have_posts() ) :
					$srv_q->the_post();
					?>
					<div class="col-md-6 col-lg-4">
						<div class="border p-4 h-100 d-flex flex-column justify-content-between">
							<div>
								<h3 class="h5 font-serif-editorial text-navy"><?php the_title(); ?></h3>
								<p class="small text-muted"><?php echo esc_html( get_the_excerpt() ); ?></p>
							</div>
							<a href="<?php the_permalink(); ?>" class="small fw-semibold text-navy text-decoration-none">
								<?php esc_html_e( 'View Details →', 'vidhi-chambers' ); ?>
							</a>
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

<!-- Advocates -->
<section class="py-5 bg-light border-bottom">
	<div class="container py-lg-4">
		<h2 class="font-serif-editorial text-navy mb-4"><?php esc_html_e( 'Meet Our Advocates', 'vidhi-chambers' ); ?></h2>
		<div class="row g-4">
			<?php
			$adv_q = new WP_Query(
				array(
					'post_type'      => 'advocate',
					'posts_per_page' => 3,
					'meta_key'       => '_vc_adv_verified',
					'meta_value'     => '1',
				)
			);
			if ( $adv_q->have_posts() ) :
				while ( $adv_q->have_posts() ) :
					$adv_q->the_post();
					$desig = (string) get_post_meta( get_the_ID(), '_vc_adv_designation', true );
					$quals = (string) get_post_meta( get_the_ID(), '_vc_adv_qualifications', true );
					?>
					<div class="col-md-4">
						<div class="bg-white border p-4 h-100">
							<?php if ( has_post_thumbnail() ) : ?>
								<div class="mb-3"><?php the_post_thumbnail( 'medium', array( 'class' => 'img-fluid w-100' ) ); ?></div>
							<?php endif; ?>
							<h3 class="h5 font-serif-editorial text-navy"><?php the_title(); ?></h3>
							<p class="small text-gold fw-semibold mb-1"><?php echo esc_html( $desig ); ?></p>
							<p class="small text-muted mb-0"><?php echo esc_html( $quals ); ?></p>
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

<!-- Enquiry & Contact Section -->
<section class="py-5 bg-white">
	<div class="container py-lg-4">
		<div class="row g-5">
			<div class="col-lg-5">
				<h2 class="font-serif-editorial text-navy mb-3"><?php esc_html_e( 'Office Location & Intake', 'vidhi-chambers' ); ?></h2>
				<p class="small text-muted"><?php echo esc_html( get_theme_mod( 'vc_office_address', '' ) ); ?></p>
				<p class="small mb-1"><strong><?php esc_html_e( 'Phone:', 'vidhi-chambers' ); ?></strong> <?php echo esc_html( get_theme_mod( 'vc_phone', '' ) ); ?></p>
				<p class="small"><strong><?php esc_html_e( 'Email:', 'vidhi-chambers' ); ?></strong> <?php echo esc_html( get_theme_mod( 'vc_email', '' ) ); ?></p>
			</div>
			<div class="col-lg-7">
				<?php get_template_part( 'template-parts/enquiry-form' ); ?>
			</div>
		</div>
	</div>
</section>

<?php
get_footer();
