import { Octokit } from '@octokit/rest';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

async function getUncachableGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

async function main() {
  try {
    const octokit = await getUncachableGitHubClient();
    
    // Get authenticated user info
    const { data: user } = await octokit.users.getAuthenticated();
    console.log(`Authenticated as: ${user.login}`);
    
    const repoName = 'michaelvicenzino-portfolio';
    
    // Check if repo already exists
    try {
      await octokit.repos.get({
        owner: user.login,
        repo: repoName
      });
      console.log(`Repository ${repoName} already exists!`);
      console.log(`URL: https://github.com/${user.login}/${repoName}`);
    } catch (error: any) {
      if (error.status === 404) {
        // Create the repository
        const { data: repo } = await octokit.repos.createForAuthenticatedUser({
          name: repoName,
          description: 'Michael Vicenzino Portfolio - A modern, cyberpunk-themed portfolio website showcasing AI & Data Strategy work and Art',
          private: false,
          has_issues: true,
          has_projects: false,
          has_wiki: false
        });
        
        console.log(`Repository created successfully!`);
        console.log(`URL: ${repo.html_url}`);
        console.log(`Clone URL: ${repo.clone_url}`);
        console.log(`\nNext steps:`);
        console.log(`1. Run: git remote add origin ${repo.clone_url}`);
        console.log(`2. Run: git push -u origin main`);
      } else {
        throw error;
      }
    }
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

main();
