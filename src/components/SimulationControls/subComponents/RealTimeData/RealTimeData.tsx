import React, { useContext } from "react";
import { useHydraulicContext } from "hooks";
import { Color, TypesOfPumps, TypesOfValves } from "types";
import { HydraulicContext } from "context";
import { Table } from "components/ui";
import EN from "constants/EN.json";

const COLORS: Color[] = ["green", "yellow", "blue"];

// The level under which the ECAM shows "LO".
const LOW_LEVEL = 20;

const sanitize = (str: string) =>
  str
    .replace(/ /g, "_")
    .replace(/[()°-]/g, "")
    .toLowerCase();

export const RealTimeData: React.FC = () => {
  const context = useContext(HydraulicContext);

  const { reservoires, pressures, pumps, valves, other } =
    useHydraulicContext(context);

  // Says only what changed state, so a screen reader isn't given every number.
  const lowReservoirs = COLORS.filter(
    (color) => reservoires[color] < LOW_LEVEL,
  ).map((color) => EN.names[color]);

  const tableDataColor = [
    {
      parameter: "Reservoir Levels (%)",
      values: {
        green: reservoires.green.toFixed(2),
        yellow: reservoires.yellow.toFixed(2),
        blue: reservoires.blue.toFixed(2),
      },
    },
    {
      parameter: "Pressure (PSI)",
      values: {
        green: pressures.green,
        yellow: pressures.yellow,
        blue: pressures.blue,
      },
    },
  ];

  const tableDataOther = [
    {
      parameter: "Air Temperature (°C)",
      value: other.airTemperature,
    },
    {
      parameter: "PTU Threshold",
      value: other.ptuThreshold,
    },
    {
      parameter: "System Speed",
      value: other.speed,
    },
    {
      parameter: "Gross Weight",
      value: other.grossWeight,
    },
  ];

  return (
    <>
      <p className="real-time-data__status" role="status">
        {lowReservoirs.length > 0
          ? `${EN.real_time_data.low_level}: ${lowReservoirs.join(", ")}`
          : EN.real_time_data.levels_normal}
      </p>

      <Table caption={EN.real_time_data.systems}>
        <thead>
          <tr>
            <th scope="col">Parameter</th>
            {COLORS.map((color) => (
              <th key={color} scope="col" className="tk-num">
                {EN.names[color]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableDataColor.map((row) => (
            <tr key={row.parameter}>
              <th scope="row">{row.parameter}</th>
              {COLORS.map((color) => (
                <td
                  key={color}
                  className="tk-num"
                  data-testid={`realTimeData-${sanitize(
                    row.parameter,
                  )}-${color}`}
                >
                  {row.values[color]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>

      <Table caption={EN.real_time_data.pumps_and_valves}>
        <thead>
          <tr>
            <th scope="col">Pump</th>
            <th scope="col">Pump Status</th>
            <th scope="col">Valve Status</th>
          </tr>
        </thead>
        <tbody>
          {(Object.keys(pumps) as TypesOfPumps[]).map((pump) => (
            <tr key={pump}>
              <th
                scope="row"
                data-testid={`realTimeData-${sanitize(pump)}-header`}
              >
                {EN.names[pump]}
              </th>
              <td data-testid={`realTimeData-pump_status-${sanitize(pump)}`}>
                {pumps[pump] ? "Active" : "Inactive"}
              </td>
              {pump in valves ? (
                <td data-testid={`realTimeData-valve_status-${sanitize(pump)}`}>
                  {valves[pump as TypesOfValves] ? "Open" : "Closed"}
                </td>
              ) : (
                <td>{EN.real_time_data.no_valve}</td>
              )}
            </tr>
          ))}
        </tbody>
      </Table>

      <Table caption={EN.real_time_data.conditions}>
        <tbody>
          {tableDataOther.map((row) => (
            <tr key={row.parameter}>
              <th scope="row">{row.parameter}</th>
              <td
                className="tk-num"
                data-testid={`realTimeData-${sanitize(row.parameter)}`}
              >
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};
