<?php
/**
 * Reusable Enquiry Form Partial
 *
 * @package Vidhi_Chambers
 */

declare(strict_types=1);

$cats = get_terms( array( 'taxonomy' => 'service_category', 'hide_empty' => false ) );
?>
<form id="vc-enquiry-form" class="bg-white border p-4" novalidate>
	<h3 class="h4 font-serif-editorial text-navy mb-2"><?php esc_html_e( 'Chamber Consultation Enquiry', 'vidhi-chambers' ); ?></h3>
	<p class="small text-muted mb-4"><?php esc_html_e( 'Enquiries are recorded confidentially for conflict verification.', 'vidhi-chambers' ); ?></p>

	<div class="d-none" aria-hidden="true">
		<input type="text" name="website" tabindex="-1" autocomplete="off" />
	</div>

	<div id="vc-enquiry-alert" class="alert d-none small" role="alert"></div>

	<div class="row g-3">
		<div class="col-md-6">
			<label class="form-label small fw-semibold"><?php esc_html_e( 'Full Name *', 'vidhi-chambers' ); ?></label>
			<input type="text" name="full_name" class="form-control" required />
		</div>
		<div class="col-md-6">
			<label class="form-label small fw-semibold"><?php esc_html_e( 'Email Address *', 'vidhi-chambers' ); ?></label>
			<input type="email" name="email" class="form-control" required />
		</div>
		<div class="col-md-6">
			<label class="form-label small fw-semibold"><?php esc_html_e( 'Phone Number *', 'vidhi-chambers' ); ?></label>
			<input type="tel" name="phone" class="form-control" required />
		</div>
		<div class="col-md-6">
			<label class="form-label small fw-semibold"><?php esc_html_e( 'City *', 'vidhi-chambers' ); ?></label>
			<input type="text" name="city" class="form-control" required />
		</div>
		<div class="col-md-6">
			<label class="form-label small fw-semibold"><?php esc_html_e( 'Relevant Legal Area *', 'vidhi-chambers' ); ?></label>
			<select name="legal_area" class="form-select" required>
				<?php if ( ! is_wp_error( $cats ) ) : ?>
					<?php foreach ( $cats as $cat ) : ?>
						<option value="<?php echo esc_attr( $cat->name ); ?>"><?php echo esc_html( $cat->name ); ?></option>
					<?php endforeach; ?>
				<?php endif; ?>
				<option value="General Legal Advisory"><?php esc_html_e( 'General Legal Advisory', 'vidhi-chambers' ); ?></option>
			</select>
		</div>
		<div class="col-md-6">
			<label class="form-label small fw-semibold"><?php esc_html_e( 'Subject *', 'vidhi-chambers' ); ?></label>
			<input type="text" name="subject" class="form-control" required />
		</div>
		<div class="col-12">
			<label class="form-label small fw-semibold"><?php esc_html_e( 'Message *', 'vidhi-chambers' ); ?></label>
			<textarea name="message" rows="4" class="form-control" required></textarea>
		</div>
		<div class="col-12">
			<div class="form-check">
				<input class="form-check-input" type="checkbox" name="bci_acknowledged" id="vcBciAck" value="1" required />
				<label class="form-check-label small text-muted" for="vcBciAck">
					<?php esc_html_e( 'I acknowledge that submitting this enquiry is voluntary and does not establish an advocate-client relationship under Bar Council of India Rule 36.', 'vidhi-chambers' ); ?>
				</label>
			</div>
		</div>
		<div class="col-12">
			<button type="submit" class="btn btn-navy px-4 py-2 small fw-semibold">
				<?php esc_html_e( 'Submit Confidential Enquiry', 'vidhi-chambers' ); ?>
			</button>
		</div>
	</div>
</form>
