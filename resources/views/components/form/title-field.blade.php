@props(['field'])

<div class="fb-field-preview fb-title-preview">
    <h3 class="fb-title-text {{ $field['cssClass'] ?? '' }}">{{ $field['label'] ?? 'Section Title' }}</h3>
</div>
