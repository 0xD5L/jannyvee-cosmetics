"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  Button,
  ErrorState,
  Input,
  Label,
  LoadingState,
} from "@jannyvee/ui";
import { getRepositories } from "@/lib/data";
import { useAdminUiStore } from "@/store/ui-store";

export default function AdminSettingsPage() {
  const pushToast = useAdminUiStore((state) => state.pushToast);

  const [storeName, setStoreName] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [whatsappConfirmed, setWhatsappConfirmed] = useState(false);
  const [addressLine, setAddressLine] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [stateName, setStateName] = useState("");
  const [country, setCountry] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [hoursLabel, setHoursLabel] = useState("");
  const [hoursConfirmed, setHoursConfirmed] = useState(false);
  const [lowStockDefault, setLowStockDefault] = useState("5");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    getRepositories()
      .settings.getPublic()
      .then((s) => {
        if (!active) return;
        setStoreName(s.storeName);
        setPhone(s.phone);
        setWhatsappNumber(s.whatsappNumber);
        setWhatsappConfirmed(s.whatsappConfirmed);
        setAddressLine(s.addressLine);
        setCity(s.city);
        setPostalCode(s.postalCode);
        setStateName(s.state);
        setCountry(s.country);
        setLatitude(String(s.latitude));
        setLongitude(String(s.longitude));
        setHoursLabel(s.hoursLabel);
        setHoursConfirmed(s.hoursConfirmed);
        setLowStockDefault(String(s.lowStockDefault));
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : "Failed to load settings."
        );
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    try {
      await getRepositories().settings.updatePublic({
        storeName: storeName.trim(),
        phone: phone.trim(),
        whatsappNumber: whatsappNumber.trim(),
        whatsappConfirmed,
        addressLine: addressLine.trim(),
        city: city.trim(),
        postalCode: postalCode.trim(),
        state: stateName.trim(),
        country: country.trim(),
        latitude: Number.parseFloat(latitude),
        longitude: Number.parseFloat(longitude),
        hoursLabel: hoursLabel.trim(),
        hoursConfirmed,
        lowStockDefault: Number.parseInt(lowStockDefault, 10) || 0,
      });
      pushToast("success", "Store settings saved.");
    } catch (err) {
      pushToast(
        "error",
        err instanceof Error ? err.message : "Failed to save settings."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingState label="Loading settings…" />;
  if (error) {
    return (
      <ErrorState message={error} onRetry={() => setAttempt((n) => n + 1)} />
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1E1714]">
          Store Settings
        </h1>
        <p className="mt-0.5 text-sm text-[#5A4D46]">
          Public contact details, WhatsApp configuration, address, and opening
          hours.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-lg border border-[#DDD3C6] bg-white p-5 sm:p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="set-store-name">Store name</Label>
            <Input
              id="set-store-name"
              required
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="set-phone">Store phone (verified listing)</Label>
            <Input
              id="set-phone"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="set-whatsapp">WhatsApp order number</Label>
            <Input
              id="set-whatsapp"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="+234 816 278 6216"
            />
            <label className="mt-2 flex items-center gap-2 text-xs text-[#3E342E] cursor-pointer">
              <input
                type="checkbox"
                checked={whatsappConfirmed}
                onChange={(e) => setWhatsappConfirmed(e.target.checked)}
                className="h-4 w-4 accent-[#9E472A]"
              />
              Confirmed this number is registered on WhatsApp
            </label>
          </div>
        </div>

        <div className="grid gap-4 border-t border-[#EFEAE2] pt-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="set-address">Street address</Label>
            <Input
              id="set-address"
              required
              value={addressLine}
              onChange={(e) => setAddressLine(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="set-city">City</Label>
            <Input
              id="set-city"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="set-postal">Postal code</Label>
            <Input
              id="set-postal"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="set-state">State</Label>
            <Input
              id="set-state"
              value={stateName}
              onChange={(e) => setStateName(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="set-country">Country</Label>
            <Input
              id="set-country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="set-lat">Latitude</Label>
            <Input
              id="set-lat"
              type="number"
              step="any"
              value={latitude}
              onChange={(e) => setLatitude(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="set-lng">Longitude</Label>
            <Input
              id="set-lng"
              type="number"
              step="any"
              value={longitude}
              onChange={(e) => setLongitude(e.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-4 border-t border-[#EFEAE2] pt-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="set-hours">Opening hours text</Label>
            <Input
              id="set-hours"
              value={hoursLabel}
              onChange={(e) => setHoursLabel(e.target.value)}
              placeholder="e.g. Mon–Sat, 8:00 AM – 8:00 PM"
            />
            <label className="mt-2 flex items-center gap-2 text-xs text-[#3E342E] cursor-pointer">
              <input
                type="checkbox"
                checked={hoursConfirmed}
                onChange={(e) => setHoursConfirmed(e.target.checked)}
                className="h-4 w-4 accent-[#9E472A]"
              />
              Hours verified by store owner (leave unchecked while unconfirmed)
            </label>
          </div>
          <div>
            <Label htmlFor="set-low-stock">Default low stock threshold</Label>
            <Input
              id="set-low-stock"
              type="number"
              min={0}
              step={1}
              value={lowStockDefault}
              onChange={(e) => setLowStockDefault(e.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-end border-t border-[#EFEAE2] pt-4">
          <Button type="submit" variant="primary" disabled={saving}>
            {saving ? "Saving…" : "Save settings"}
          </Button>
        </div>
      </form>
    </div>
  );
}
