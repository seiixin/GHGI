<?php

namespace App\Jobs;

use App\Services\EmissionComputationService;
use App\Services\EmissionIndexService;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class RecomputeEmissionsJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * The inventory year to recompute.
     *
     * @var int
     */
    public int $year;

    /**
     * Create a new job instance.
     */
    public function __construct(int $year)
    {
        $this->year = $year;
    }

    /**
     * Execute the job.
     */
    public function handle(
        EmissionComputationService $computation,
        EmissionIndexService $indexService
    ): void {
        $computation->recomputeForYear($this->year);
        $indexService->recomputeForYear($this->year);
    }
}
