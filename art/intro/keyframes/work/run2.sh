cd "$(dirname "$0")"
run(){ id=$1; shift; args=(); for r in "$@"; do args+=(-i "$r"); done
 codex exec -m gpt-6.2-astra --skip-git-repo-check -s workspace-write -C "$(pwd -W)" "${args[@]}" - < $id.txt > $id.log 2>&1; echo "$id $(ls -la $id.png 2>&1)"; }
run n1-calm mage.png &
run n2-titan-rise blue-screen-titan.png &
run n3-cliffhanger brawler.png kitsune.png engineer.png firewall.png blue-screen-titan.png &
run n4-slash feudal.png &
wait; echo ALLDONE
