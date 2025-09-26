import type { ArousalEntry } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

interface ArousalLogProps {
  log: ArousalEntry[];
}

export function ArousalLog({ log }: ArousalLogProps) {
  const getLevelVariant = (level: number) => {
    if (level > 7) return 'destructive';
    if (level > 4) return 'secondary';
    return 'default';
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Arousal Log</CardTitle>
        <CardDescription>Your history of arousal levels.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow p-0">
        <ScrollArea className="h-[500px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Level</TableHead>
                <TableHead>Notes</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {log.length > 0 ? (
                log.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell>
                      <Badge variant={getLevelVariant(entry.level)}>{entry.level}</Badge>
                    </TableCell>
                    <TableCell>{entry.notes}</TableCell>
                    <TableCell className="text-right text-muted-foreground text-xs">
                      {format(entry.timestamp, 'MMM d, yyyy, h:mm a')}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="h-24 text-center">
                    No entries yet. Add one to get started.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
