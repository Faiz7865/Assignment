@props(['field'])

<div class="fb-field-preview">
    <label class="fb-field-label">
        {{ $field['label'] ?? 'State' }}
        @if($field['required'] ?? false)
            <span class="fb-required">*</span>
        @endif
    </label>
    <select class="fb-input fb-select {{ $field['cssClass'] ?? '' }}" disabled>
        <option value="" disabled selected>Select state...</option>
        <option>Gujarat</option>
        <option>Maharashtra</option>
        <option>Rajasthan</option>
        <option>Karnataka</option>
        <option>Tamil Nadu</option>
    </select>
</div>
