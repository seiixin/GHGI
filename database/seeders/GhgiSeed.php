<?php

namespace Database\Seeders;

use App\Models\EmissionTotal;
use App\Models\Municipality;
use App\Models\Scope;
use App\Models\Sector;
use App\Models\SectorEmission;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class GhgiSeed extends Seeder
{
    public function run(): void
    {
        $scopes = [
            ['name' => 'Scope 1', 'code' => 'S1', 'color' => '#22c55e', 'description' => 'Direct emissions'],
            ['name' => 'Scope 2', 'code' => 'S2', 'color' => '#3b82f6', 'description' => 'Indirect from purchased electricity'],
            ['name' => 'Scope 3', 'code' => 'S3', 'color' => '#f97316', 'description' => 'Other indirect emissions'],
        ];

        $scopeModels = [];
        foreach ($scopes as $scope) {
            $scopeModels[$scope['code']] = Scope::firstOrCreate(
                ['code' => $scope['code']],
                $scope
            );
        }

        $municipalities = ['San Pedro', 'Santa Rosa', 'Biñan', 'Calamba', 'Los Baños'];

        $muniModels = [];
        foreach ($municipalities as $name) {
            $muniModels[$name] = Municipality::firstOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name, 'slug' => Str::slug($name)]
            );
        }

        $sectors = [
            ['code' => 'STAT_RES',  'name' => 'Stationary Combustion – Residential', 'scope' => 'S1', 'color' => '#15803d'],
            ['code' => 'STAT_COM',  'name' => 'Stationary Combustion – Commercial', 'scope' => 'S1', 'color' => '#16a34a'],
            ['code' => 'MOBILE',    'name' => 'Mobile Combustion – Transport',       'scope' => 'S1', 'color' => '#22c55e'],
            ['code' => 'ELEC_RES',  'name' => 'Electricity – Residential',           'scope' => 'S2', 'color' => '#2563eb'],
            ['code' => 'ELEC_COM',  'name' => 'Electricity – Commercial',            'scope' => 'S2', 'color' => '#3b82f6'],
            ['code' => 'WASTE',     'name' => 'Waste & Wastewater',                  'scope' => 'S3', 'color' => '#f97316'],
        ];

        $sectorModels = [];
        foreach ($sectors as $sector) {
            $sectorModels[$sector['code']] = Sector::firstOrCreate(
                ['code' => $sector['code']],
                [
                    'name' => $sector['name'],
                    'scope_id' => $scopeModels[$sector['scope']]->id,
                    'color' => $sector['color'],
                    'description' => null,
                ]
            );
        }

        $years = [2019, 2020, 2021, 2022, 2023];

        foreach ($years as $year) {
            foreach ($muniModels as $muni) {
                foreach ($scopeModels as $scopeCode => $scope) {
                    $base = match ($scopeCode) {
                        'S1' => 800,
                        'S2' => 600,
                        'S3' => 400,
                        default => 200,
                    };
                    $noise = rand(-100, 100);

                    EmissionTotal::updateOrCreate(
                        [
                            'municipality_id' => $muni->id,
                            'scope_id'        => $scope->id,
                            'year'            => $year,
                        ],
                        ['total_emission' => $base + $noise]
                    );
                }

                foreach ($sectorModels as $code => $sector) {
                    $base = match ($code) {
                        'STAT_RES' => 200,
                        'STAT_COM' => 180,
                        'MOBILE'   => 250,
                        'ELEC_RES' => 200,
                        'ELEC_COM' => 220,
                        'WASTE'    => 160,
                        default    => 100,
                    };
                    $noise = rand(-40, 40);

                    SectorEmission::updateOrCreate(
                        [
                            'municipality_id' => $muni->id,
                            'sector_id'       => $sector->id,
                            'year'            => $year,
                        ],
                        ['emission' => $base + $noise]
                    );
                }
            }
        }
    }
}
