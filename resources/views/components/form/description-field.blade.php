@props(['field'])

<div class="fb-field-preview fb-description-preview">
    <p class="fb-description-text {{ $field['cssClass'] ?? '' }}">{{ $field['defaultValue'] ?? 'Add a description to provide additional context for your form.' }}</p>
</div>
