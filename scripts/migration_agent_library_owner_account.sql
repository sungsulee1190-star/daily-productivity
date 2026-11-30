CREATE TABLE agent_library_private.owner_account (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE
);
REVOKE ALL ON agent_library_private.owner_account FROM PUBLIC, anon, authenticated;
CREATE OR REPLACE FUNCTION public.can_read_agent_library() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT EXISTS (
    SELECT 1 FROM agent_library_private.owner_account o
    JOIN auth.users u ON u.id = o.user_id
    WHERE o.user_id = (SELECT auth.uid()) AND u.email_confirmed_at IS NOT NULL
  )
$$;
REVOKE ALL ON FUNCTION public.can_read_agent_library() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.can_read_agent_library() TO authenticated;
