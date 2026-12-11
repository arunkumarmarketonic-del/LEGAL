<?php
/**
 * Secure Enquiry Form Processor, Database Table & Admin Management Page
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function vc_create_enquiries_table(): void {
	global $wpdb;
	$table_name      = $wpdb->prefix . 'vc_enquiries';
	$charset_collate = $wpdb->get_charset_collate();

	$sql = "CREATE TABLE IF NOT EXISTS {$table_name} (
		id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
		reference_code varchar(32) NOT NULL,
		full_name varchar(120) NOT NULL,
		email varchar(160) NOT NULL,
		phone varchar(40) NOT NULL,
		city varchar(100) NOT NULL,
		subject varchar(180) NOT NULL,
		legal_area varchar(120) NOT NULL,
		message text NOT NULL,
		status varchar(24) NOT NULL DEFAULT 'new',
		created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
		PRIMARY KEY  (id)
	) {$charset_collate};";

	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	dbDelta( $sql );
}
add_action( 'after_switch_theme', 'vc_create_enquiries_table' );

function vc_handle_enquiry_ajax(): void {
	check_ajax_referer( 'vc_enquiry_nonce', 'nonce' );

	// Honeypot check.
	if ( ! empty( $_POST['website'] ?? '' ) ) {
		wp_send_json_error( array( 'message' => __( 'Automated submission rejected.', 'vidhi-chambers' ) ), 400 );
	}

	$full_name  = sanitize_text_field( wp_unslash( $_POST['full_name'] ?? '' ) );
	$email      = sanitize_email( wp_unslash( $_POST['email'] ?? '' ) );
	$phone      = sanitize_text_field( wp_unslash( $_POST['phone'] ?? '' ) );
	$city       = sanitize_text_field( wp_unslash( $_POST['city'] ?? '' ) );
	$subject    = sanitize_text_field( wp_unslash( $_POST['subject'] ?? '' ) );
	$legal_area = sanitize_text_field( wp_unslash( $_POST['legal_area'] ?? '' ) );
	$message    = sanitize_textarea_field( wp_unslash( $_POST['message'] ?? '' ) );
	$bci_ack    = ! empty( $_POST['bci_acknowledged'] );

	if ( empty( $full_name ) || ! is_email( $email ) || empty( $phone ) || empty( $city ) || empty( $subject ) || empty( $message ) || ! $bci_ack ) {
		wp_send_json_error( array( 'message' => __( 'Please complete all required fields and acknowledge the BCI notice.', 'vidhi-chambers' ) ), 400 );
	}

	global $wpdb;
	$table_name = $wpdb->prefix . 'vc_enquiries';
	$ref_code   = 'VC-' . gmdate( 'Y' ) . '-' . strtoupper( wp_generate_password( 6, false, false ) );

	$inserted = $wpdb->insert(
		$table_name,
		array(
			'reference_code' => $ref_code,
			'full_name'      => $full_name,
			'email'          => $email,
			'phone'          => $phone,
			'city'           => $city,
			'subject'        => $subject,
			'legal_area'     => $legal_area,
			'message'        => $message,
			'status'         => 'new',
			'created_at'     => current_time( 'mysql' ),
		),
		array( '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s', '%s' )
	);

	if ( false === $inserted ) {
		wp_send_json_error( array( 'message' => __( 'Database error while recording enquiry.', 'vidhi-chambers' ) ), 500 );
	}

	$notify_to = sanitize_email( (string) get_theme_mod( 'vc_admin_email', get_option( 'admin_email' ) ) );
	if ( is_email( $notify_to ) ) {
		wp_mail(
			$notify_to,
			sprintf( '[%s] New Chamber Enquiry: %s', $ref_code, $subject ),
			sprintf(
				"Reference: %s\nName: %s\nEmail: %s\nPhone: %s\nCity: %s\nLegal Area: %s\n\nMessage:\n%s",
				$ref_code,
				$full_name,
				$email,
				$phone,
				$city,
				$legal_area,
				$message
			)
		);
	}

	wp_send_json_success(
		array(
			'reference' => $ref_code,
			'message'   => sprintf( __( 'Enquiry %s recorded confidentially.', 'vidhi-chambers' ), $ref_code ),
		)
	);
}
add_action( 'wp_ajax_vc_submit_enquiry', 'vc_handle_enquiry_ajax' );
add_action( 'wp_ajax_nopriv_vc_submit_enquiry', 'vc_handle_enquiry_ajax' );

function vc_register_enquiries_admin_menu(): void {
	add_menu_page(
		__( 'Chamber Enquiries', 'vidhi-chambers' ),
		__( 'Chamber Enquiries', 'vidhi-chambers' ),
		'manage_options',
		'vc-enquiries',
		'vc_render_enquiries_admin_page',
		'dashicons-email-alt',
		26
	);
}
add_action( 'admin_menu', 'vc_register_enquiries_admin_menu' );

function vc_render_enquiries_admin_page(): void {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'Unauthorized access.', 'vidhi-chambers' ) );
	}

	global $wpdb;
	$table_name = $wpdb->prefix . 'vc_enquiries';

	if ( isset( $_POST['vc_delete_enquiry_id'], $_POST['_wpnonce'] ) && wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ) ), 'vc_manage_enquiry' ) ) {
		$del_id = absint( $_POST['vc_delete_enquiry_id'] );
		$wpdb->delete( $table_name, array( 'id' => $del_id ), array( '%d' ) );
	}

	$rows = $wpdb->get_results( "SELECT * FROM {$table_name} ORDER BY created_at DESC LIMIT 100" ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
	?>
	<div class="wrap">
		<h1><?php esc_html_e( 'Confidential Chamber Enquiries', 'vidhi-chambers' ); ?></h1>
		<table class="widefat fixed striped">
			<thead>
				<tr>
					<th><?php esc_html_e( 'Reference', 'vidhi-chambers' ); ?></th>
					<th><?php esc_html_e( 'Name', 'vidhi-chambers' ); ?></th>
					<th><?php esc_html_e( 'Contact', 'vidhi-chambers' ); ?></th>
					<th><?php esc_html_e( 'Legal Area', 'vidhi-chambers' ); ?></th>
					<th><?php esc_html_e( 'Subject & Summary', 'vidhi-chambers' ); ?></th>
					<th><?php esc_html_e( 'Actions', 'vidhi-chambers' ); ?></th>
				</tr>
			</thead>
			<tbody>
				<?php if ( empty( $rows ) ) : ?>
					<tr><td colspan="6"><?php esc_html_e( 'No enquiries submitted yet.', 'vidhi-chambers' ); ?></td></tr>
				<?php else : ?>
					<?php foreach ( $rows as $row ) : ?>
						<tr>
							<td><strong><?php echo esc_html( $row->reference_code ); ?></strong><br /><small><?php echo esc_html( $row->created_at ); ?></small></td>
							<td><?php echo esc_html( $row->full_name ); ?><br /><small><?php echo esc_html( $row->city ); ?></small></td>
							<td><?php echo esc_html( $row->email ); ?><br /><?php echo esc_html( $row->phone ); ?></td>
							<td><?php echo esc_html( $row->legal_area ); ?></td>
							<td><strong><?php echo esc_html( $row->subject ); ?></strong><br /><?php echo esc_html( $row->message ); ?></td>
							<td>
								<form method="post">
									<?php wp_nonce_field( 'vc_manage_enquiry' ); ?>
									<input type="hidden" name="vc_delete_enquiry_id" value="<?php echo esc_attr( (string) $row->id ); ?>" />
									<button type="submit" class="button button-secondary"><?php esc_html_e( 'Delete', 'vidhi-chambers' ); ?></button>
								</form>
							</td>
						</tr>
					<?php endforeach; ?>
				<?php endif; ?>
			</tbody>
		</table>
	</div>
	<?php
}
