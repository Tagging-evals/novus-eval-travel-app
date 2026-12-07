import { Button } from "./button";

export function TripActions() {
  return (
    <div className="trip-actions">
      <Button data-novus-id="global-invite-a-friend" variant="outline" onClick={() => undefined}>
        Invite a friend
      </Button>
      <Button data-novus-id="global-book-this-trip" onClick={() => undefined}>Book this trip</Button>
    </div>
  );
}
