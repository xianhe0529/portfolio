import { useEffect, useRef, useState } from 'react';

export default function ArtworkModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const backdropStarted = useRef(false);
  const [imageState, setImageState] = useState('loading');

  // 브라우저 기본 dialog를 React 화면이 생성된 뒤 엽니다.
  useEffect(() => {
    const dialog = dialogRef.current;
    const previousTrigger = document.activeElement;
    dialog.showModal();
    document.documentElement.classList.add('modal-open');
    closeRef.current.focus();
    return () => {
      dialog.close();
      document.documentElement.classList.remove('modal-open');
      if (previousTrigger instanceof HTMLElement && previousTrigger.isConnected) previousTrigger.focus();
    };
  }, []);

  function isBackdrop(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    return event.target === event.currentTarget && (
      event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom
    );
  }

  return (
    <dialog ref={dialogRef} className="modal" id="modal" aria-labelledby="modal-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onPointerDown={event => { backdropStarted.current = isBackdrop(event); }}
      onPointerUp={event => {
        if (backdropStarted.current && isBackdrop(event)) onClose();
        backdropStarted.current = false;
      }}
      onPointerCancel={() => { backdropStarted.current = false; }}>
      <div className="modal-head">
        <h2 className="modal-title" id="modal-title">{project.title} · 원본 시안</h2>
        <a className="modal-original" href={project.full} target="_blank" rel="noopener noreferrer">원본 새 탭으로 보기 ↗</a>
        <button ref={closeRef} type="button" className="modal-close" aria-label="시안 모달 닫기" onClick={onClose}>닫기</button>
      </div>
      <div className="modal-body">
        <p className="modal-status" role="status" hidden={imageState === 'loaded'}>
          {imageState === 'error'
            ? '이미지를 불러오지 못했어요. 작업물의 full 경로와 파일명을 확인해 주세요.'
            : '시안을 불러오는 중이에요…'}
        </p>
        <img className="modal-image" src={project.full} alt={`${project.title} 전체 시안`}
          hidden={imageState !== 'loaded'} onLoad={() => setImageState('loaded')} onError={() => setImageState('error')} />
      </div>
    </dialog>
  );
}
