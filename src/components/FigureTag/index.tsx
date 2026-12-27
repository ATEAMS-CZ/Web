import React from 'react';
import {findMember} from '../../data/team';
import {NameTag, NameTagProps} from '../NameTag';

interface FigureTagProps extends Omit<NameTagProps, 'name' | 'rank'> {
  memberKey: string;
}

export const FigureTag = ({memberKey, ...props}: FigureTagProps) => {
  const member = findMember(memberKey);

  return member ? (
    <NameTag
      name={member.name}
      rank={member.rank}
      position={'absolute'}
      left={'50%'}
      transform={'translate(-50%, -100%)'}
      {...props}
    />
  ) : null;
};
