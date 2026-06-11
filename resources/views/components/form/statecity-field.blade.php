@props(['field'])

<div class="fb-field-preview">
    <label class="fb-field-label">
        {{ $field['label'] ?? 'State & City' }}
        @if($field['required'] ?? false)
            <span class="fb-required">*</span>
        @endif
    </label>
    <div class="fb-statecity-row {{ $field['cssClass'] ?? '' }}">
        <div class="fb-statecity-col">
            <label class="fb-field-sublabel">State</label>
            <select class="fb-input fb-select" disabled>
                <option value="" disabled selected>Select state...</option>
                <option>Gujarat</option>
                <option>Maharashtra</option>
            </select>
        </div>
        <div class="fb-statecity-col">
            <label class="fb-field-sublabel">City</label>
            <select class="fb-input fb-select" disabled>
                <option value="" disabled selected>Select city...</option>
                <option>Ahmedabad</option>
                <option>Mumbai</option>
            </select>
        </div>
    </div>
</div>
