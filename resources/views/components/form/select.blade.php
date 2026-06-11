@props(['field'])

<div class="fb-field-preview">
    <label class="fb-field-label">
        {{ $field['label'] ?? 'Dropdown' }}
        @if($field['required'] ?? false)
            <span class="fb-required">*</span>
        @endif
    </label>
    <select class="fb-input fb-select {{ $field['cssClass'] ?? '' }}" disabled>
        <option value="" disabled selected>Select an option...</option>
    </select>
    <div class="fb-options-preview">
        @foreach(($field['options'] ?? ['Option 1', 'Option 2']) as $option)
            <span class="fb-option-tag">{{ $option }}</span>
        @endforeach
    </div>
</div>
