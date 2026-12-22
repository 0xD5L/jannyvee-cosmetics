import { SEED_SETTINGS } from "../../seed/settings";
import type { Unsubscribe } from "../../types/common";
import type {
  PublicSettings,
  UpdatePublicSettingsInput,
} from "../../types/settings";
import { validateSettingsInput } from "../../validation/schemas";
import type { SettingsRepository } from "../interfaces";
import {
  MOCK_STORAGE_KEYS,
  mockTick,
  readMockJson,
  subscribeMockKey,
  writeMockJson,
} from "./storage";

function loadSettings(): PublicSettings {
  return readMockJson<PublicSettings>(MOCK_STORAGE_KEYS.settings, SEED_SETTINGS);
}

export function createMockSettingsRepository(): SettingsRepository {
  return {
    async getPublic(): Promise<PublicSettings> {
      await mockTick();
      return loadSettings();
    },

    async updatePublic(input: UpdatePublicSettingsInput): Promise<PublicSettings> {
      validateSettingsInput(input);
      const current = loadSettings();
      const updated: PublicSettings = {
        ...current,
        ...input,
        storeName:
          input.storeName !== undefined
            ? input.storeName.trim()
            : current.storeName,
        phone:
          input.phone !== undefined ? input.phone.trim() : current.phone,
        whatsappNumber:
          input.whatsappNumber !== undefined
            ? input.whatsappNumber.trim()
            : current.whatsappNumber,
        addressLine:
          input.addressLine !== undefined
            ? input.addressLine.trim()
            : current.addressLine,
        hoursLabel:
          input.hoursLabel !== undefined
            ? input.hoursLabel.trim()
            : current.hoursLabel,
        currency: "NGN",
        updatedAt: new Date().toISOString(),
      };
      writeMockJson(MOCK_STORAGE_KEYS.settings, updated);
      return updated;
    },

    subscribePublic(
      onData: (settings: PublicSettings) => void,
      onError: (error: Error) => void
    ): Unsubscribe {
      const emit = () => {
        try {
          onData(loadSettings());
        } catch (err) {
          onError(err instanceof Error ? err : new Error("Failed to read settings."));
        }
      };
      emit();
      return subscribeMockKey(MOCK_STORAGE_KEYS.settings, emit);
    },
  };
}
