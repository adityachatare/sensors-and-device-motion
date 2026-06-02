import { Accelerometer } from "expo-sensors";
import { useEffect, useState } from "react";

export function useAccelerometer() {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [z, setZ] = useState(0);

  useEffect(() => {
    let subscription;
    async () => {
      const isAvailable = await Accelerometer.isAvailableAsync();
      setAvailable(isAvailable);
      if (!isAvailable) return;
      Accelerometer.setUpdateInterval(100);
    };
  }, []);
}
