@props(['field'])

<div class="fb-field-preview">
    <label class="fb-field-label">
        {{ $field['label'] ?? 'Radio Buttons' }}
        @if($field['required'] ?? false)
            <span class="fb-required">*</span>
        @endif
    </label>
    <div class="fb-radio-group {{ $field['cssClass'] ?? '' }}">
        @foreach(($field['options'] ?? ['Option 1', 'Option 2']) as $option)
            <label class="fb-radio-item">
                <input type="radio" name="radio_preview" disabled>
                <span class="fb-radio-custom"></span>
                <span class="fb-radio-label">{{ $option }}</span>
            </label>
        @endforeach
    </div>
</div>
