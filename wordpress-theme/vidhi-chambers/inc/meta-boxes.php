<?php
/**
 * Native WordPress Meta Boxes (Zero Paid ACF Dependencies)
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function vc_register_meta_boxes(): void {
	add_meta_box(
		'vc_service_details',
		__( 'Legal Service Details & Statutory Provisions', 'vidhi-chambers' ),
		'vc_render_service_meta_box',
		'legal_service',
		'normal',
		'high'
	);

	add_meta_box(
		'vc_advocate_details',
		__( 'Advocate Credentials & BCI Verification', 'vidhi-chambers' ),
		'vc_render_advocate_meta_box',
		'advocate',
		'normal',
		'high'
	);
}
add_action( 'add_meta_boxes', 'vc_register_meta_boxes' );

function vc_render_service_meta_box( WP_Post $post ): void {
	wp_nonce_field( 'vc_save_service_meta', 'vc_service_meta_nonce' );
	$intro      = (string) get_post_meta( $post->ID, '_vc_service_intro', true );
	$provisions = (string) get_post_meta( $post->ID, '_vc_service_provisions', true );
	$procedures = (string) get_post_meta( $post->ID, '_vc_service_procedures', true );
	$faq_q      = (string) get_post_meta( $post->ID, '_vc_service_faq_q', true );
	$faq_a      = (string) get_post_meta( $post->ID, '_vc_service_faq_a', true );
	?>
	<p>
		<label for="vc_service_intro"><strong><?php esc_html_e( 'Introduction Summary', 'vidhi-chambers' ); ?></strong></label><br />
		<textarea id="vc_service_intro" name="vc_service_intro" rows="3" class="widefat"><?php echo esc_textarea( $intro ); ?></textarea>
	</p>
	<p>
		<label for="vc_service_provisions"><strong><?php esc_html_e( 'Relevant Statutes / Legal Provisions (one per line)', 'vidhi-chambers' ); ?></strong></label><br />
		<textarea id="vc_service_provisions" name="vc_service_provisions" rows="4" class="widefat"><?php echo esc_textarea( $provisions ); ?></textarea>
	</p>
	<p>
		<label for="vc_service_procedures"><strong><?php esc_html_e( 'Procedural Stages (one per line)', 'vidhi-chambers' ); ?></strong></label><br />
		<textarea id="vc_service_procedures" name="vc_service_procedures" rows="4" class="widefat"><?php echo esc_textarea( $procedures ); ?></textarea>
	</p>
	<p>
		<label for="vc_service_faq_q"><strong><?php esc_html_e( 'Key Service FAQ Question', 'vidhi-chambers' ); ?></strong></label><br />
		<input type="text" id="vc_service_faq_q" name="vc_service_faq_q" value="<?php echo esc_attr( $faq_q ); ?>" class="widefat" />
	</p>
	<p>
		<label for="vc_service_faq_a"><strong><?php esc_html_e( 'Key Service FAQ Answer', 'vidhi-chambers' ); ?></strong></label><br />
		<textarea id="vc_service_faq_a" name="vc_service_faq_a" rows="3" class="widefat"><?php echo esc_textarea( $faq_a ); ?></textarea>
	</p>
	<?php
}

function vc_render_advocate_meta_box( WP_Post $post ): void {
	wp_nonce_field( 'vc_save_advocate_meta', 'vc_advocate_meta_nonce' );
	$designation = (string) get_post_meta( $post->ID, '_vc_adv_designation', true );
	$quals       = (string) get_post_meta( $post->ID, '_vc_adv_qualifications', true );
	$enrolment   = (string) get_post_meta( $post->ID, '_vc_adv_enrolment', true );
	$bar_council = (string) get_post_meta( $post->ID, '_vc_adv_bar_council', true );
	$areas       = (string) get_post_meta( $post->ID, '_vc_adv_areas', true );
	$verified    = (string) get_post_meta( $post->ID, '_vc_adv_verified', true );
	?>
	<p>
		<label for="vc_adv_designation"><strong><?php esc_html_e( 'Designation', 'vidhi-chambers' ); ?></strong></label><br />
		<input type="text" id="vc_adv_designation" name="vc_adv_designation" value="<?php echo esc_attr( $designation ); ?>" class="widefat" />
	</p>
	<p>
		<label for="vc_adv_qualifications"><strong><?php esc_html_e( 'Educational Qualifications', 'vidhi-chambers' ); ?></strong></label><br />
		<input type="text" id="vc_adv_qualifications" name="vc_adv_qualifications" value="<?php echo esc_attr( $quals ); ?>" class="widefat" />
	</p>
	<p>
		<label for="vc_adv_enrolment"><strong><?php esc_html_e( 'Bar Council Enrolment Number', 'vidhi-chambers' ); ?></strong></label><br />
		<input type="text" id="vc_adv_enrolment" name="vc_adv_enrolment" value="<?php echo esc_attr( $enrolment ); ?>" class="widefat" />
	</p>
	<p>
		<label for="vc_adv_bar_council"><strong><?php esc_html_e( 'State Bar Council', 'vidhi-chambers' ); ?></strong></label><br />
		<input type="text" id="vc_adv_bar_council" name="vc_adv_bar_council" value="<?php echo esc_attr( $bar_council ); ?>" class="widefat" />
	</p>
	<p>
		<label for="vc_adv_areas"><strong><?php esc_html_e( 'Areas of Practice (comma-separated)', 'vidhi-chambers' ); ?></strong></label><br />
		<input type="text" id="vc_adv_areas" name="vc_adv_areas" value="<?php echo esc_attr( $areas ); ?>" class="widefat" />
	</p>
	<p>
		<label>
			<input type="checkbox" name="vc_adv_verified" value="1" <?php checked( $verified, '1' ); ?> />
			<?php esc_html_e( 'Verified for Public Publication (Bar Council Rule 36 check)', 'vidhi-chambers' ); ?>
		</label>
	</p>
	<?php
}

function vc_save_custom_meta_boxes( int $post_id ): void {
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}

	if ( isset( $_POST['vc_service_meta_nonce'] ) && wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['vc_service_meta_nonce'] ) ), 'vc_save_service_meta' ) ) {
		if ( current_user_can( 'edit_post', $post_id ) ) {
			update_post_meta( $post_id, '_vc_service_intro', sanitize_textarea_field( wp_unslash( $_POST['vc_service_intro'] ?? '' ) ) );
			update_post_meta( $post_id, '_vc_service_provisions', sanitize_textarea_field( wp_unslash( $_POST['vc_service_provisions'] ?? '' ) ) );
			update_post_meta( $post_id, '_vc_service_procedures', sanitize_textarea_field( wp_unslash( $_POST['vc_service_procedures'] ?? '' ) ) );
			update_post_meta( $post_id, '_vc_service_faq_q', sanitize_text_field( wp_unslash( $_POST['vc_service_faq_q'] ?? '' ) ) );
			update_post_meta( $post_id, '_vc_service_faq_a', sanitize_textarea_field( wp_unslash( $_POST['vc_service_faq_a'] ?? '' ) ) );
		}
	}

	if ( isset( $_POST['vc_advocate_meta_nonce'] ) && wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['vc_advocate_meta_nonce'] ) ), 'vc_save_advocate_meta' ) ) {
		if ( current_user_can( 'edit_post', $post_id ) ) {
			update_post_meta( $post_id, '_vc_adv_designation', sanitize_text_field( wp_unslash( $_POST['vc_adv_designation'] ?? '' ) ) );
			update_post_meta( $post_id, '_vc_adv_qualifications', sanitize_text_field( wp_unslash( $_POST['vc_adv_qualifications'] ?? '' ) ) );
			update_post_meta( $post_id, '_vc_adv_enrolment', sanitize_text_field( wp_unslash( $_POST['vc_adv_enrolment'] ?? '' ) ) );
			update_post_meta( $post_id, '_vc_adv_bar_council', sanitize_text_field( wp_unslash( $_POST['vc_adv_bar_council'] ?? '' ) ) );
			update_post_meta( $post_id, '_vc_adv_areas', sanitize_text_field( wp_unslash( $_POST['vc_adv_areas'] ?? '' ) ) );
			update_post_meta( $post_id, '_vc_adv_verified', isset( $_POST['vc_adv_verified'] ) ? '1' : '0' );
		}
	}
}
add_action( 'save_post', 'vc_save_custom_meta_boxes' );
