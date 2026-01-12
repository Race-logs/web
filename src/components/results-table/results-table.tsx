import type { AthleteRaceResult } from "../../entities/athlete-race-result";
import React from "react";
import "./styles.css";
import { formatTime } from "./format-time";
import { RedirectButton } from "../redirect-button/redirect-button";

type ResultsListProps = {
  results: AthleteRaceResult[];
  onRedirect: (s: string) => void;
};

export const ResultsTable = ({ results, onRedirect }: ResultsListProps) => {
  const handleRaceDetailRedirect = (raceId: string) => {
    onRedirect(raceId);
  };

  const handleAthleteDetailRedirect = (athleteId: string) => {
    onRedirect(athleteId);
  };

  return (
    <table className="results-table">
      <thead>
        <tr>
          <th>Pos</th>
          <th>N°</th>
          <th>Atleta</th>
          <th>Tempo</th>
          <th>Cat</th>
          <th>Dist</th>
          <th>min/km</th>
        </tr>
      </thead>
      <tbody>
        {results.map((result, index) => {
          const {
            athlete: {
              id: athleteId,
              firstName,
              lastName,
              gender,
              yearOfBirth,
            },
            category,
            bibNumber,
            sportsClub,
            position,
            timeMillis,
            gapMillis,
            paceMillisPerKm,
            id,
            race: { name: raceName, id: raceId },
          } = result;

          const previousRaceId = results[index - 1]?.race.id ?? null;
          const showRaceHeader = raceId !== previousRaceId;

          return (
            <React.Fragment key={id}>
              {showRaceHeader && (
                <tr className="results-table__race-header">
                  <td colSpan={10}>
                    <div className="results-table__race-name">
                      {raceName}
                      <RedirectButton
                        label={`Vai ai dettagli della gara ${raceName}`}
                        onClick={() =>
                          handleRaceDetailRedirect(`race id is ${raceId}`)
                        }
                      />
                    </div>
                  </td>
                </tr>
              )}
              <tr>
                <td>{position}</td>
                <td>{bibNumber}</td>
                <td className="results-table__stacked-rows">
                  <span className="results-table__athlete-name">
                    {`${lastName} ${firstName}`}
                    <RedirectButton
                      label={`Vai ai dettagli di ${lastName} ${firstName}`}
                      onClick={() =>
                        handleAthleteDetailRedirect(
                          `athlete id is ${athleteId}`,
                        )
                      }
                    />
                  </span>

                  <span>{sportsClub}</span>
                </td>
                <td className="results-table__race-time">
                  {formatTime(timeMillis)}
                </td>
                <td className="results-table__stacked-rows">
                  <span>{`${category}${category ? "-" : ""}${gender}`}</span>
                  <span>{yearOfBirth}</span>
                </td>
                <td>
                  {gapMillis === 0
                    ? formatTime(gapMillis)
                    : `+${formatTime(gapMillis)}`}
                </td>
                <td>{formatTime(paceMillisPerKm)}</td>
              </tr>
            </React.Fragment>
          );
        })}
      </tbody>
    </table>
  );
};
