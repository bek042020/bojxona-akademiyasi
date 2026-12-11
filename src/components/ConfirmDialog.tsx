import { useEffect, useRef } from 'react';
import { Icon } from './Icon';
export function ConfirmDialog({title,message,confirmLabel,onConfirm,onCancel}:{title:string;message:string;confirmLabel:string;onConfirm:()=>void;onCancel:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{ref.current?.showModal();return()=>ref.current?.close();},[]);
 return <dialog className="confirm-dialog" ref={ref} onCancel={e=>{e.preventDefault();onCancel();}} aria-labelledby="confirm-title"><span className="dialog-icon"><Icon name="refresh" size={27}/></span><h2 id="confirm-title">{title}</h2><p>{message}</p><div className="dialog-actions"><button className="btn btn-secondary" autoFocus onClick={onCancel}>Bekor qilish</button><button className="btn btn-danger" onClick={onConfirm}>{confirmLabel}</button></div></dialog>;
}
