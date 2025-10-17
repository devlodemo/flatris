// @flow

import React, { Fragment, Component } from 'react';
import { getCurPlayer, getOtherPlayer } from 'shared/reducers/game';
import Shake from '../../shared/effects/Shake';
import Button from '../../shared/Button';
import VictoryCelebration from '../../shared/VictoryCelebration';
import Invite from '../Invite';
import Screen from '../shared/Screen';

import type { User, Player, Game } from 'shared/types/state';

type Props = {
  disabled: boolean,
  curUser: User,
  game: Game,
  onRestart: Function,
};

export default class GameOver extends Component<Props> {
  render() {
    const { disabled, curUser, game, onRestart } = this.props;
    const curPlayer = getCurPlayer(game, curUser);
    const otherPlayer = getOtherPlayer(game, curPlayer);

    if (!otherPlayer) {
      return <Invite disabled={disabled} gameId={game.id} onPlay={onRestart} />;
    }

    const isVictory = curPlayer.status === 'WON';
    
    return (
      <Fragment>
        <VictoryCelebration show={true} victory={isVictory} />
        <Screen
          title={getMultiTitle(curPlayer)}
          message={getMultiMessage(curPlayer, otherPlayer)}
          actions={[
            <Shake time={otherPlayer.ping}>
              <Button disabled={disabled} onClick={onRestart}>
                Again
              </Button>
            </Shake>,
          ]}
        />
        {curPlayer.maxCombo > 2 && (
          <div className="game-stats" data-testid="game-stats">
            <div className="stat-item">
              <div className="stat-label">Max Combo</div>
              <div className="stat-value">{curPlayer.maxCombo}x</div>
            </div>
            {curPlayer.tetrises > 0 && (
              <div className="stat-item">
                <div className="stat-label">Tetrises</div>
                <div className="stat-value">{curPlayer.tetrises}</div>
              </div>
            )}
            <style jsx>{`
              .game-stats {
                position: absolute;
                bottom: 80px;
                left: 50%;
                transform: translateX(-50%);
                display: flex;
                gap: 20px;
                padding: 15px 25px;
                background: rgba(255, 255, 255, 0.9);
                border-radius: 8px;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
              }

              .stat-item {
                text-align: center;
              }

              .stat-label {
                font-family: 'Teko', sans-serif;
                font-size: 1em;
                color: #9ba4ab;
                text-transform: uppercase;
                letter-spacing: 0.03em;
              }

              .stat-value {
                font-family: 'Teko', sans-serif;
                font-size: 2em;
                font-weight: 700;
                color: #f39c12;
                margin-top: -5px;
              }
            `}</style>
          </div>
        )}
      </Fragment>
    );
  }
}

function getMultiTitle(curPlayer: Player) {
  return curPlayer.status === 'LOST' ? 'You lost!' : 'You won!';
}

function getMultiMessage(curPlayer: Player, otherPlayer: Player) {
  const maxLosses = Math.max(curPlayer.losses, otherPlayer.losses);
  const numWins = maxLosses + 1;
  const numGames = numWins * 2 - 1;
  const bestOutOfMsg = `Best ${numWins} out of ${numGames}?`;

  if (curPlayer.status === 'LOST') {
    return (
      <Fragment>
        <p>
          Oh well... better luck
          <br />
          next time.
        </p>
        <p>
          <strong>{bestOutOfMsg}</strong>
        </p>
      </Fragment>
    );
  }

  return (
    <Fragment>
      <p>You kicked ass.</p>
      <p>
        <strong>{bestOutOfMsg}</strong>
      </p>
    </Fragment>
  );
}
