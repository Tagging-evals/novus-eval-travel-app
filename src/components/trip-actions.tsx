import { Button } from "./button";

export function TripActions() {
  return (
    <div className="trip-actions">
      <Button variant="outline" onClick={() => undefined}>
        Invite a friend
      </Button>
      <Button onClick={() => undefined}>Book this trip</Button>
    </div>
  );
}
