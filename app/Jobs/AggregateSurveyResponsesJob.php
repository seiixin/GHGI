<?php

namespace App\Jobs;

use App\Services\SurveyAggregationService;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class AggregateSurveyResponsesJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * The inventory year to aggregate.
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
    public function handle(SurveyAggregationService $service): void
    {
        $service->aggregateForYear($this->year);
    }
}
