@props(['field'])

<div class="fb-field-preview">
    <label class="fb-field-label">
        {{ $field['label'] ?? 'Checkboxes' }}
        @if($field['required'] ?? false)
            <span class="fb-required">*</span>
        @endif
    </label>
    <div class="fb-checkbox-group {{ $field['cssClass'] ?? '' }}">
        @foreach(($field['options'] ?? ['Option 1', 'Option 2']) as $option)
            <label class="fb-checkbox-item">
                <input type="checkbox" disabled>
                <span class="fb-checkbox-custom"></span>
                <span class="fb-checkbox-label">{{ $option }}</span>
            </label>
        @endforeach
    </div>
</div>
