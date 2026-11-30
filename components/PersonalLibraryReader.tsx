'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useTodoStore } from '@/store/todoStore'

type Entry = { slug: string; title: string; source: string }

function DocumentBody({ slug }: { slug: string }) {
  const [body, setBody] = useState<string>()
  useEffect(() => {
    let active = true
    void (async () => {
      try {
        const { data, error } = await createClient().from('agent_library_documents')
          .select('content').eq('slug', slug).single()
        if (error) throw error
        if (active) setBody(data.content)
      } catch { if (active) setBody('원문을 읽지 못했습니다. 문서를 닫고 다시 열어 주세요.') }
    })()
    return () => { active = false }
  }, [slug])
  return <pre className="my-3 whitespace-pre-wrap break-words text-sm">{body ?? '원문을 읽고 있습니다…'}</pre>
}

function Library({ clip, agent }: { clip: string; agent: string }) {
  const [entries, setEntries] = useState<Entry[]>([])
  const [status, setStatus] = useState('문서 목록을 읽고 있습니다…')
  const [selected, setSelected] = useState('')
  useEffect(() => {
    let active = true
    void (async () => {
      try {
        const db = createClient()
        const access = await db.rpc('can_read_agent_library')
        if (access.error) throw access.error
        if (!access.data) { if (active) setStatus('원문 열람을 허용한 계정으로 로그인해 주세요.'); return }
        const { data, error } = await db.from('agent_library_documents')
          .select('slug,title,source').eq('family', agent).like('slug', clip + '/%').order('slug')
        if (error) throw error
        if (active) { setEntries(data); setStatus(data.length ? '' : '이 기기에서 아직 동기화된 문서가 없습니다.') }
      } catch { if (active) setStatus('문서 목록을 불러오지 못했습니다. 연결 상태를 확인해 주세요.') }
    })()
    return () => { active = false }
  }, [clip, agent])
  const names: Record<string,string> = { memory: '메모리', skills: '스킬', instructions: '에이전트 지침', archive: '아카이브' }
  return <section className="border-t-4 border-emerald-800 bg-white p-4">
    <h2 className="font-semibold">{clip === 'work' ? '회사 PC' : 'Mac mini'} · 에이전트 문서</h2>
    {status && <p role="status" className="mt-3 text-sm">{status}</p>}
    {Object.entries(names).map(([group, title]) => {
      const rows = entries.filter(row => row.slug.split('/')[2] === group)
      if (!rows.length) return null
      return <div key={group} className="mt-3"><h3 className="text-sm font-semibold">{title} · {rows.length}</h3>
        {rows.map(row => <div key={row.slug} className="border-b py-1">
          <button type="button" className="w-full py-2 text-left underline" aria-expanded={selected === row.slug}
            onClick={() => setSelected(selected === row.slug ? '' : row.slug)}>{row.title}</button>
          {selected === row.slug && <><small className="break-all">{row.source}</small><DocumentBody key={row.slug} slug={row.slug}/></>}
        </div>)}</div>
    })}
  </section>
}

export default function PersonalLibraryReader({ agent }: { agent: string }) {
  const clip = useTodoStore(state => state.activeClip)
  return <Library key={clip + '/' + agent} clip={clip} agent={agent}/>
}
