import { useSeoMeta } from '@unhead/react';
import { ArrowUpRight, BookOpenCheck, Fingerprint, HardDrive, ShieldCheck } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const VAULT_URL = 'https://open-knowledge-vault-sip-01.vercel.app';
const VAULT_REPO = 'https://github.com/SIP-01/Open-Knowledge-Vault';

const CAPABILITIES = [
  { icon: BookOpenCheck, title: 'Bibliographic catalogue', description: 'Curate source-attributed metadata from public indexes. Imported records stay metadata-only until their rights are reviewed.' },
  { icon: ShieldCheck, title: 'Rights-aware preservation', description: 'Only public-domain, openly licensed or explicitly authorized files can enter the binary preservation workflow.' },
  { icon: HardDrive, title: 'Independent verified replicas', description: 'Blossom storage with SHA-256 read-back verification keeps file integrity separate from the Nostr event transport.' },
  { icon: Fingerprint, title: 'Signer-approved publication', description: 'Publish Nsite manifests and immutable snapshots through NIP-07 or NIP-55. Private keys remain inside the signer.' },
];

export default function KnowledgeVaultPage() {
  useSeoMeta({ title: 'Open Knowledge Vault - Dsearch', description: 'Rights-aware knowledge preservation connected to the SIP-01 ecosystem.' });
  return (
    <Layout>
      <div className="container max-w-5xl py-10">
        <header className="max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">SIP-01 ecosystem / preservation</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Open Knowledge Vault</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Dsearch is the search and index layer. Open Knowledge Vault is the preservation workspace:
            catalogue knowledge, review provenance and rights, verify authorized files, replicate to
            independent Blossom storage, and publish a signed Nsite snapshot.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild><a href={VAULT_URL} target="_blank" rel="noopener noreferrer">Open Knowledge Vault <ArrowUpRight className="ml-2 h-4 w-4" /></a></Button>
            <Button variant="outline" asChild><a href={VAULT_REPO} target="_blank" rel="noopener noreferrer">View source</a></Button>
          </div>
        </header>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {CAPABILITIES.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
                <CardTitle>{title}</CardTitle>
              </CardHeader>
              <CardContent><p className="text-sm leading-relaxed text-muted-foreground">{description}</p></CardContent>
            </Card>
          ))}
        </div>
        <Card className="mt-8 border-primary/20">
          <CardContent className="py-6">
            <h2 className="text-xl font-semibold">The protocol boundary matters</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              SIP-01 kind 39697 continues to represent web observations. Orbstr's companion capability profile (kind 39698)
              describes discoverable services. The Vault publishes NIP-5A named-site manifests (kind 35128) and immutable
              snapshots (kind 5128); Blossom stores the separately addressed file and site objects. Dsearch links these
              systems without merging their event schemas or claiming that a catalogue record grants permission to redistribute.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Keep unclear-rights works metadata-only. Never submit an nsec to Dsearch or the Vault: signer approvals happen locally through NIP-07 or NIP-55.
            </p>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
