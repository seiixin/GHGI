<?php

namespace App\Http\Controllers;

use App\Models\QuantificationSheetGroup;
use App\Models\QuantificationSheet;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Inertia\Inertia;

class QuantificationSettingsController extends Controller
{
    /**
     * Display the Quantification Settings admin panel.
     *
     * Shows all sheet groups and their sheets.
     */
    public function index(Request $request)
    {
        $groups = QuantificationSheetGroup::with(['sheets' => function ($q) {
                $q->orderBy('display_order')->orderBy('name');
            }])
            ->orderBy('display_order')
            ->orderBy('name')
            ->get();

        return Inertia::render('QuantificationSettings/Index', [
            'auth' => [
                'user' => $request->user(),
            ],
            'groups' => $groups,
            'flash' => [
                'success' => session('success'),
                'error' => session('error'),
            ],
        ]);
    }

    /**
     * Store a new sheet group.
     */
    public function storeGroup(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255'],
            'display_order' => ['nullable', 'integer', 'min:0'],
        ]);

        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($data['name']);
        }

        if (! isset($data['display_order'])) {
            $maxOrder = QuantificationSheetGroup::max('display_order');
            $data['display_order'] = $maxOrder !== null ? $maxOrder + 1 : 1;
        }

        QuantificationSheetGroup::create($data);

        return Redirect::back()->with('success', 'Quantification sheet group created.');
    }

    /**
     * Update an existing sheet group.
     */
    public function updateGroup(Request $request, QuantificationSheetGroup $group)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255'],
            'display_order' => ['nullable', 'integer', 'min:0'],
        ]);

        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($data['name']);
        }

        $group->update($data);

        return Redirect::back()->with('success', 'Quantification sheet group updated.');
    }

    /**
     * Delete a sheet group.
     *
     * For safety, we block deletion if the group still has sheets.
     */
    public function destroyGroup(QuantificationSheetGroup $group)
    {
        if ($group->sheets()->exists()) {
            return Redirect::back()->with('error', 'Cannot delete a group that still has sheets.');
        }

        $group->delete();

        return Redirect::back()->with('success', 'Quantification sheet group deleted.');
    }

    /**
     * Store a new sheet under a group.
     */
    public function storeSheet(Request $request)
    {
        $data = $request->validate([
            'group_id' => ['required', 'exists:quantification_sheet_groups,id'],
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255'],
            'display_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($data['name']);
        }

        if (! isset($data['display_order'])) {
            $maxOrder = QuantificationSheet::where('group_id', $data['group_id'])->max('display_order');
            $data['display_order'] = $maxOrder !== null ? $maxOrder + 1 : 1;
        }

        $data['is_active'] = $data['is_active'] ?? true;

        QuantificationSheet::create($data);

        return Redirect::back()->with('success', 'Quantification sheet created.');
    }

    /**
     * Update an existing sheet.
     */
    public function updateSheet(Request $request, QuantificationSheet $sheet)
    {
        $data = $request->validate([
            'group_id' => ['required', 'exists:quantification_sheet_groups,id'],
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255'],
            'display_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($data['name']);
        }

        $data['is_active'] = $data['is_active'] ?? false;

        $sheet->update($data);

        return Redirect::back()->with('success', 'Quantification sheet updated.');
    }

    /**
     * Delete a sheet.
     */
    public function destroySheet(QuantificationSheet $sheet)
    {
        $sheet->delete();

        return Redirect::back()->with('success', 'Quantification sheet deleted.');
    }
}
