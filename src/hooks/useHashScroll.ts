import {useLayoutEffect} from 'react';

export const useHashScroll = () => {
  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;

    const {style} = document.documentElement;
    style.scrollBehavior = 'auto';
    target.scrollIntoView();
    style.scrollBehavior = '';
  }, []);
};
