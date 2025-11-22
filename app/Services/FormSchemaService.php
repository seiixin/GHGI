<?php

namespace App\Services;

use App\Models\Form;

class FormSchemaService
{
    /**
     * Return normalized field definitions from a form's JSON schema.
     *
     * The schema column is expected to be an array like:
     * [
     *   { "name": "household_count", "label": "No. of households", "type": "number", "required": true },
     *   ...
     * ]
     */
    public function getFields(Form $form): array
    {
        $schema = $form->schema ?? [];

        if (! is_array($schema)) {
            return [];
        }

        return array_values(array_filter($schema, function ($field) {
            return isset($field['name']);
        }));
    }

    /**
     * Extract only schema-defined fields from a request payload.
     */
    public function extractPayload(array $input, Form $form): array
    {
        $fields = $this->getFields($form);
        $allowed = collect($fields)->pluck('name')->all();

        return collect($input)
            ->only($allowed)
            ->toArray();
    }
}
