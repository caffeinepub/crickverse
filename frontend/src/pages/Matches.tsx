import { MatchSchedule } from '../components/MatchSchedule';
import { TeamRankings } from '../components/TeamRankings';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function Matches() {
  return (
    <div className="space-y-4">
      <h1 className="font-display font-bold text-2xl text-foreground">Matches</h1>
      <Tabs defaultValue="schedule">
        <TabsList className="w-full">
          <TabsTrigger value="schedule" className="flex-1">Schedule</TabsTrigger>
          <TabsTrigger value="rankings" className="flex-1">Rankings</TabsTrigger>
        </TabsList>
        <TabsContent value="schedule" className="mt-4">
          <MatchSchedule />
        </TabsContent>
        <TabsContent value="rankings" className="mt-4">
          <TeamRankings />
        </TabsContent>
      </Tabs>
    </div>
  );
}
