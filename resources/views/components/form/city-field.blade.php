@props(['field'])

<div class="fb-field-preview">
    <label class="fb-field-label">
        {{ $field['label'] ?? 'City' }}
        @if($field['required'] ?? false)
            <span class="fb-required">*</span>
        @endif
    </label>
    <select class="fb-input fb-select {{ $field['cssClass'] ?? '' }}" disabled>
        <option value="" disabled selected>Select city...</option>
        <option>Ahmedabad</option>
        <option>Rajkot</option>
        <option>Surat</option>
        <option>Mumbai</option>
        <option>Pune</option>
    </select>
</div>
